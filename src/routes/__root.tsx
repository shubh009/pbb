import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useState, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportError } from "../lib/error-reporting";

// The page tree is a client-only SPA (react-router-dom). Loading it lazily
// keeps it — and its browser-only router — out of the server render graph, so
// SSR never evaluates client router modules.
const App = lazy(() => import("../App"));

function NotFoundComponent() {
  return null;
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportError(error instanceof Error ? error : new Error(String(error)), { boundary: "root" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong. Try refreshing the page.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="btn-saffron"
          >
            Try again
          </button>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1.0, viewport-fit=cover" },
      { title: "Pebbles Business Bay — Premium Office Spaces for Lease" },
      {
        name: "description",
        content:
          "Premium office spaces for lease that redefine productivity. This project is intended solely for leasing : not applicable for sale.",
      },
      { name: "author", content: "Pebbles Business Bay" },
      { property: "og:site_name", content: "Pebbles Business Bay" },
      { property: "og:title", content: "Pebbles Business Bay — Premium Office Spaces for Lease" },
      {
        property: "og:description",
        content:
          "Premium office spaces for lease that redefine productivity. This project is intended solely for leasing : not applicable for sale.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Pebbles Business Bay — Premium Office Spaces for Lease" },
      {
        name: "twitter:description",
        content:
          "Premium office spaces for lease that redefine productivity. This project is intended solely for leasing : not applicable for sale.",
      },
      {
        property: "og:image",
        content: "https://pebblesbusinessbay.com/wp-content/uploads/2025/12/cropped-PBB_Final-logo_symbol-2-1-270x270.png",
      },
      { property: "og:image:width", content: "270" },
      { property: "og:image:height", content: "270" },
      { property: "og:image:type", content: "image/png" },
      {
        name: "twitter:image",
        content: "https://pebblesbusinessbay.com/wp-content/uploads/2025/12/cropped-PBB_Final-logo_symbol-2-1-270x270.png",
      },
      { property: "og:url", content: "https://pebblesbusinessbay.com/" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      {
        rel: "icon",
        type: "image/png",
        href: "https://pebblesbusinessbay.com/wp-content/uploads/2025/12/cropped-PBB_Final-logo_symbol-2-1-32x32.png",
        sizes: "32x32",
      },
      {
        rel: "icon",
        type: "image/png",
        href: "https://pebblesbusinessbay.com/wp-content/uploads/2025/12/cropped-PBB_Final-logo_symbol-2-1-192x192.png",
        sizes: "192x192",
      },
      {
        rel: "apple-touch-icon",
        href: "https://pebblesbusinessbay.com/wp-content/uploads/2025/12/cropped-PBB_Final-logo_symbol-2-1-180x180.png",
      },
      { rel: "preload", as: "font", type: "font/woff2", href: "/fonts/TrajanPro-Regular.woff2", crossOrigin: "anonymous" },
      // { rel: "preload", as: "font", type: "font/woff2", href: "/fonts/Satoshi-Regular.woff2", crossOrigin: "anonymous" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-HQDNGF6YK5"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());

              gtag('config', 'G-HQDNGF6YK5');
            `,
          }}
        />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function ClientOnly({ children }: { children: ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  if (!hydrated) return null;
  return <>{children}</>;
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <ClientOnly>
        <Suspense fallback={null}>
          <App />
        </Suspense>
      </ClientOnly>
      {/* TanStack routes still mount (as null components) to satisfy the router */}
      <Outlet />
    </QueryClientProvider>
  );
}
