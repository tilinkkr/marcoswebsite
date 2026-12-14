"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function GlobalRouteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    const path =
      typeof window !== "undefined" ? window.location.pathname || "/" : "/";
    if (path.startsWith("/admin")) return;
    void fetch("/api/desk/health", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        source: "error_boundary",
        route_path: path,
        message: (error.message || "Route error boundary triggered").slice(0, 300),
        detail: [
          error.digest ? `digest=${error.digest}` : "",
          error.stack ? error.stack.slice(0, 800) : "",
        ]
          .filter(Boolean)
          .join(" | "),
        device:
          typeof window !== "undefined" && window.innerWidth < 768
            ? "mobile"
            : "desktop",
      }),
      keepalive: true,
      credentials: "same-origin",
    }).catch(() => {});
  }, [error]);

  return (
    <main className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-start justify-center gap-4 px-6 py-24 text-[#eee8dc]">
      <p className="font-mono text-xs tracking-[0.2em] text-[#d37345] uppercase">
        MARKOS / RECOVERY
      </p>
      <h1 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
        This page hit a temporary error
      </h1>
      <p className="text-sm leading-relaxed text-[#a8a096]">
        The issue has been logged automatically for the MARKOS operations desk.
        You can retry right now or head back to the main site.
      </p>
      <div className="flex flex-wrap gap-3 pt-2">
        <button
          type="button"
          onClick={() => reset()}
          className="border border-[#8b462d] bg-[#4b2117] px-5 py-2.5 text-sm font-semibold text-white"
        >
          Try again
        </button>
        <Link
          href="/"
          className="border border-[#3a3029] bg-[#12100e] px-5 py-2.5 text-sm text-[#eee8dc]"
        >
          Return home
        </Link>
      </div>
    </main>
  );
}
