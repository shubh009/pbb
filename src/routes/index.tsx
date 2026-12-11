import { createFileRoute } from "@tanstack/react-router";

// Rendering is owned by the client-side <App /> mounted in __root.tsx
// (BrowserRouter + Routes). This route file exists only so TanStack Router
// has a match for "/". It intentionally renders nothing.
export const Route = createFileRoute("/")({
  component: () => null,
});
