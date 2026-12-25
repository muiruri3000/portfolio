"use client";

import { useReportWebVitals } from "next/web-vitals";

interface WebVitalEntry {
  name: string;
  value: number;
  rating?: string;
  id: string;
}

declare global {
  interface Window {
    __WEB_VITALS__?: Record<string, WebVitalEntry>;
  }
}

/**
 * Lightweight Core Web Vitals (LCP, CLS, INP, FCP, TTFB) observer:
 * - Exposes latest field metrics on `window.__WEB_VITALS__` for live DevTools/RUM checks
 * - Optionally beacons metrics to `NEXT_PUBLIC_VITALS_ENDPOINT` when configured
 */
export function WebVitalsReporter() {
  useReportWebVitals((metric) => {
    if (typeof window === "undefined") return;

    const entry: WebVitalEntry = {
      name: metric.name,
      value: Math.round(
        metric.name === "CLS" ? metric.value * 1000 : metric.value
      ),
      rating: "rating" in metric ? String(metric.rating) : undefined,
      id: metric.id,
    };

    window.__WEB_VITALS__ = {
      ...(window.__WEB_VITALS__ ?? {}),
      [metric.name]: entry,
    };

    const endpoint = process.env.NEXT_PUBLIC_VITALS_ENDPOINT;
    if (endpoint && typeof navigator.sendBeacon === "function") {
      navigator.sendBeacon(
        endpoint,
        JSON.stringify({
          ...entry,
          path: window.location.pathname,
          ts: Date.now(),
        })
      );
    }
  });

  return null;
}
