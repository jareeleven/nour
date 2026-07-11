import React from "react";
import { createRoot } from "react-dom/client";
import NourApp from "./NourApp.jsx";

/**
 * NourApp.jsx was built for the Claude.ai artifact runtime, which
 * provides a `window.storage` key/value API for persistence.
 * Outside that environment (e.g. this standalone Vite build), we
 * polyfill the same interface on top of localStorage so the app
 * runs unmodified. Replace this polyfill with real Firestore calls
 * when wiring up the production backend (see firestore.rules and
 * scripts/seed_firestore.js for the intended schema).
 */
if (!window.storage) {
  window.storage = {
    async get(key) {
      const raw = localStorage.getItem(key);
      if (raw === null) return null;
      return { key, value: raw, shared: false };
    },
    async set(key, value) {
      localStorage.setItem(key, value);
      return { key, value, shared: false };
    },
    async delete(key) {
      localStorage.removeItem(key);
      return { key, deleted: true, shared: false };
    },
    async list(prefix = "") {
      const keys = Object.keys(localStorage).filter((k) => k.startsWith(prefix));
      return { keys, prefix, shared: false };
    },
  };
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <NourApp />
  </React.StrictMode>
);
