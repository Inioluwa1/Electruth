import { createRoot } from "react-dom/client";
import "../app/globals.css";
import App from "./App.tsx";

if (typeof window !== "undefined" && "serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch(() => {
      // Optional offline caching failed; continue normally
    });
  });
}

createRoot(document.getElementById("root")!).render(<App />);
