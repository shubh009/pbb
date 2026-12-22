import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { ArrowUpRight, Loader2 } from "lucide-react";
import {
  LANDMARKS,
  PBB_COORDS,
  getGoogleMapsDirectionsUrl,
  type Landmark,
} from "@/data/pbbLocation";

interface PbbLocationMapProps {
  visibleLandmarks: Landmark[];
  selectedLandmark: Landmark;
  onSelectLandmark: (id: string) => void;
}

interface RouteStats {
  dist: string;
  time: string;
  isLive: boolean;
}

function createLandmarkIcon(name: string, isSelected: boolean) {
  const bg = isSelected ? "var(--pbb-gold)" : "var(--pbb-bg)";
  const color = isSelected ? "var(--pbb-gold-ink)" : "var(--pbb-ink)";
  const border = isSelected ? "var(--pbb-gold-ink)" : "var(--pbb-gold)";
  const scale = isSelected ? "transform:scale(1.06);" : "";

  return L.divIcon({
    className: "",
    html: `<div style="background:${bg};color:${color};border:1.5px solid ${border};padding:4px 9px;border-radius:999px;font:600 10px ui-monospace,SFMono-Regular,Menlo,monospace;white-space:nowrap;box-shadow:0 4px 12px rgba(0,0,0,0.22);${scale}">${name}</div>`,
    iconAnchor: [44, 13],
  });
}

export default function PbbLocationMap({
  visibleLandmarks,
  selectedLandmark,
  onSelectLandmark,
}: PbbLocationMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const routeLayerRef = useRef<L.LayerGroup | L.Polyline | null>(null);
  const markersRef = useRef<Record<string, L.Marker>>({});
  const onSelectRef = useRef(onSelectLandmark);
  onSelectRef.current = onSelectLandmark;

  const [isLoadingRoute, setIsLoadingRoute] = useState(false);
  const [routeStats, setRouteStats] = useState<RouteStats>({
    dist: selectedLandmark.dist,
    time: selectedLandmark.time,
    isLive: false,
  });

  // Initialize Leaflet map once
  useEffect(() => {
    const el = containerRef.current;
    if (!el || mapRef.current) return;

    const map = L.map(el, {
      zoomControl: true,
      scrollWheelZoom: false,
    }).setView(PBB_COORDS, 14);

    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 19,
    }).addTo(map);

    const pbbIcon = L.divIcon({
      className: "",
      html: `<div style="background:var(--pbb-gold);color:var(--pbb-gold-ink);border:2px solid var(--pbb-gold-ink);padding:5px 11px;border-radius:999px;font:700 10px ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:0.06em;white-space:nowrap;box-shadow:0 6px 18px rgba(0,0,0,0.32);">PBB TOWER</div>`,
      iconSize: [96, 28],
      iconAnchor: [48, 14],
    });
    L.marker(PBB_COORDS, { icon: pbbIcon, zIndexOffset: 600 }).addTo(map);

    const markers: Record<string, L.Marker> = {};
    LANDMARKS.forEach((landmark) => {
      const marker = L.marker([landmark.lat, landmark.lng], {
        icon: createLandmarkIcon(landmark.name, landmark.id === selectedLandmark.id),
      });
      marker.on("click", () => onSelectRef.current(landmark.id));
      marker.addTo(map);
      markers[landmark.id] = marker;
    });

    markersRef.current = markers;
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      routeLayerRef.current = null;
      markersRef.current = {};
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync marker visibility and active highlight when category or selection changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const visibleIds = new Set(visibleLandmarks.map((l) => l.id));

    LANDMARKS.forEach((landmark) => {
      const marker = markersRef.current[landmark.id];
      if (!marker) return;
      const isVisible = visibleIds.has(landmark.id);
      const isSelected = landmark.id === selectedLandmark.id;

      if (isVisible && !map.hasLayer(marker)) {
        marker.addTo(map);
      } else if (!isVisible && map.hasLayer(marker)) {
        map.removeLayer(marker);
      }

      marker.setIcon(createLandmarkIcon(landmark.name, isSelected));
      marker.setZIndexOffset(isSelected ? 400 : 100);
    });
  }, [visibleLandmarks, selectedLandmark.id]);

  // Draw live OSRM road route with AbortController and fallback polyline
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const controller = new AbortController();
    let active = true;

    setRouteStats({
      dist: selectedLandmark.dist,
      time: selectedLandmark.time,
      isLive: false,
    });
    setIsLoadingRoute(true);

    if (routeLayerRef.current) {
      map.removeLayer(routeLayerRef.current);
      routeLayerRef.current = null;
    }

    const url = `https://router.project-osrm.org/route/v1/driving/${PBB_COORDS[1]},${PBB_COORDS[0]};${selectedLandmark.lng},${selectedLandmark.lat}?overview=full&geometries=geojson`;

    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error("OSRM route request failed");
        return res.json();
      })
      .then((data) => {
        if (!active || !mapRef.current) return;
        const route = data?.routes?.[0];
        if (!route?.geometry) throw new Error("No route returned");

        const km = `${(route.distance / 1000).toFixed(1)} km`;
        const mins = `${Math.max(1, Math.round(route.duration / 60))} mins`;
        setRouteStats({ dist: km, time: mins, isLive: true });

        const outerLine = L.geoJSON(route.geometry, {
          style: {
            color: "#1967D2",
            weight: 8,
            opacity: 0.92,
            lineCap: "round",
            lineJoin: "round",
          },
        });
        const innerLine = L.geoJSON(route.geometry, {
          style: {
            color: "#4285F4",
            weight: 4.5,
            opacity: 1,
            lineCap: "round",
            lineJoin: "round",
          },
        });
        const group = L.layerGroup([outerLine, innerLine]).addTo(mapRef.current);
        routeLayerRef.current = group;
        mapRef.current.fitBounds(outerLine.getBounds(), { padding: [56, 56] });
      })
      .catch((err) => {
        if (!active || err?.name === "AbortError" || !mapRef.current) return;
        const fallback = L.polyline(
          [PBB_COORDS, [selectedLandmark.lat, selectedLandmark.lng]],
          {
            color: "#1A73E8",
            weight: 4,
            dashArray: "6 6",
            opacity: 0.9,
          },
        ).addTo(mapRef.current);
        routeLayerRef.current = fallback;
        mapRef.current.fitBounds(fallback.getBounds(), { padding: [56, 56] });
      })
      .finally(() => {
        if (active) setIsLoadingRoute(false);
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [selectedLandmark]);

  const directionsUrl = getGoogleMapsDirectionsUrl(selectedLandmark.query);

  return (
    <div className="pbb-leaflet-wrap relative h-[440px] w-full overflow-hidden rounded-2xl border border-[var(--pbb-line)] bg-[var(--pbb-bg)] sm:h-[520px]">
      <div ref={containerRef} className="z-10 h-full w-full" />

      {/* Selected Route Floating Card */}
      <div className="absolute bottom-3 right-3 z-[400] w-[calc(100%-1.5rem)] max-w-[320px] space-y-2 rounded-xl border border-[var(--pbb-line)] bg-[var(--pbb-surface)]/95 px-4 py-3 shadow-xl backdrop-blur-md">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--pbb-gold)]">
                {selectedLandmark.cat}
              </span>
              {routeStats.isLive && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[var(--pbb-gold-soft)] px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-[var(--pbb-gold)]">
                  Live Route
                </span>
              )}
            </div>
            <p className="mt-0.5 truncate font-display text-sm tracking-wide text-[var(--pbb-ink)]">
              {selectedLandmark.name}
            </p>
            <p className="mt-0.5 text-[11px] leading-snug text-[var(--pbb-muted)]">
              {selectedLandmark.note}
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-[var(--pbb-gold)] px-2.5 py-1 font-mono text-[10px] font-semibold text-[var(--pbb-gold-ink)]">
            {isLoadingRoute ? (
              <Loader2 className="h-3 w-3 animate-spin" />
            ) : (
              routeStats.time
            )}
          </span>
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-[var(--pbb-line)] pt-2 font-mono text-[11px]">
          <span className="text-[var(--pbb-muted)]">{routeStats.dist}</span>
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-[var(--pbb-gold)] transition hover:opacity-80"
          >
            Directions
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}

