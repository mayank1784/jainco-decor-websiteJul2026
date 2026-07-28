"use client";
import { useEffect } from "react";

// Registers the service worker so the site is installable (PWA) and works
// offline. Safe no-op where service workers aren't supported.
export function PWARegister() {
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
  }, []);
  return null;
}
