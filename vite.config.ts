import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { nitro } from "nitro/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

/**
 * Vite configuration for the ADC website.
 *
 * The app is a TanStack Start project: an SSR shell (src/routes/__root.tsx)
 * and a custom server entry (src/server.ts) wrap a client-rendered React tree.
 *
 * Nitro is the server/build toolkit. It auto-detects the deployment host at
 * build time — a Node server locally (`.output/`), and the host's native
 * format on Vercel / Netlify / Cloudflare when their build env is present — so
 * no host-specific config is needed here. Plugin order matters: tanstackStart()
 * runs route-tree codegen and SSR wiring, nitro() wires the server build, then
 * the React plugin transforms JSX.
 */
export default defineConfig({
  server: {
    host: true,
  },
  resolve: {
    // Vite 8 resolves the "@/*" alias from tsconfig.json natively.
    tsconfigPaths: true,
  },
  plugins: [
    // Tailwind CSS v4, driven straight from src/styles.css.
    tailwindcss(),

    // TanStack Start: file-based routing codegen, SSR, and the request
    // pipeline. `server.entry` points at our own src/server.ts so the
    // hardened error handling there stays in the request path.
    tanstackStart({
      server: { entry: "server" },
    }),

    // Nitro: builds the server output and targets the deployment host.
    nitro(),

    // React Fast Refresh + JSX. Added last, per the framework.
    viteReact(),
  ],
});
