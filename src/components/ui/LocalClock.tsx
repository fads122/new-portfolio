"use client";

import { useEffect, useRef } from "react";
import { Clock } from "lucide-react";

/** Live local time in the Philippines (UTC+8). Updates a text node directly, no React re-renders. */
export default function LocalClock({ className }: { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-PH", {
      timeZone: "Asia/Manila",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });
    const update = () => {
      if (ref.current) ref.current.textContent = fmt.format(new Date()) + " PHT";
    };
    update();
    let id = 0;
    const start = () => {
      window.clearInterval(id);
      if (!document.hidden) id = window.setInterval(update, 1000);
    };
    const onVisibility = () => {
      update();
      start();
    };
    start();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <span className={className}>
      <Clock className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
      <span ref={ref} className="tabular-nums" suppressHydrationWarning>
        --:--:-- PHT
      </span>
    </span>
  );
}
