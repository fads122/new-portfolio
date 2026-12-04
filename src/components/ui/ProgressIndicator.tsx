import type { Ref } from "react";
import { cn } from "@/lib/utils";

type Props = {
  barRef: Ref<HTMLDivElement>;
  current: string;
  total: string;
  className?: string;
};

/** Thin progress rail. The bar is scaled directly by the scroll timeline (no React re-renders). */
export default function ProgressIndicator({ barRef, current, total, className }: Props) {
  return (
    <div className={cn("flex items-center gap-4", className)}>
      <span className="label-mono w-6 tabular-nums">{current}</span>
      <div className="relative h-px flex-1 bg-current/25" role="presentation">
        <div ref={barRef} className="absolute inset-0 origin-left scale-x-0 bg-current" />
      </div>
      <span className="label-mono w-6 text-right tabular-nums opacity-60">{total}</span>
    </div>
  );
}
