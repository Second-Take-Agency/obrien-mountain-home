import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

const container = document.getElementById("root")!;

// Pages built by scripts/prerender.mjs arrive as finished HTML. Hydrating keeps
// that HTML on screen while the route's code loads (no blank flash) instead of
// throwing it away. Anything else (the 404 page, a route that fell back to the
// SPA shell) renders from scratch as before.
if (container.dataset.prerendered === "true") {
  hydrateRoot(container, <App />);
} else {
  createRoot(container).render(<App />);
}
