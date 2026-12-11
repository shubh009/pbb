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
      { title: "ADC Ludhiana — Townships on Canal Road | ADC Group" },
      {
        name: "description",
        content:
          "ADC Group builds gated townships and landmarks in Ludhiana — Ananta Enclave, Nivasa, Jansukh and Ananta Street. Trust. Craft. Legacy.",
      },
      { name: "author", content: "ADC Group" },
      { property: "og:title", content: "ADC Ludhiana — Townships on Canal Road | ADC Group" },
      {
        property: "og:description",
        content:
          "ADC Group builds gated townships and landmarks in Ludhiana — Ananta Enclave, Nivasa, Jansukh and Ananta Street. Trust. Craft. Legacy.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "ADC Ludhiana — Townships on Canal Road | ADC Group" },
      { name: "twitter:description", content: "ADC Group builds gated townships and landmarks in Ludhiana — Ananta Enclave, Nivasa, Jansukh and Ananta Street. Trust. Craft. Legacy." },
      { property: "og:image", content: "https://adcbharat.com/brand/adc-logo.png" },
      { name: "twitter:image", content: "https://adcbharat.com/brand/adc-logo.png" },
      { property: "og:url", content: "https://adcbharat.com/" },
      { name: "google-site-verification", content: "Gxf6qetz4HcAP5pt9wOdONj4l1vnlb205aqm3OPQS5w" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "icon", type: "image/png", href: "/brand/favicon.png", sizes: "256x256" },
      { rel: "apple-touch-icon", href: "/brand/apple-touch-icon.png" },
      { rel: "preload", as: "font", type: "font/woff2", href: "/fonts/TrajanPro-Regular.woff2", crossOrigin: "anonymous" },
      { rel: "preload", as: "font", type: "font/woff2", href: "/fonts/Satoshi-Regular.woff2", crossOrigin: "anonymous" },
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
