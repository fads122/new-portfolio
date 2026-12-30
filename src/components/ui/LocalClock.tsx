"use client";

import { useEffect, useState } from "react";
import { Clock } from "lucide-react";

/** Live local time in the Philippines (UTC+8). */
export default function LocalClock({ className }: { className?: string }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-PH", {
      timeZone: "Asia/Manila",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });
    const update = () => setTime(fmt.format(new Date()));
    const first = window.setTimeout(update, 0);
    const id = window.setInterval(update, 1000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(id);
    };
  }, []);

  return (
    <span className={className}>
      <Clock className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
      <span className="tabular-nums" suppressHydrationWarning>
        {time ?? "--:--:--"} PHT
      </span>
    </span>
  );
}
