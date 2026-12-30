import Image from "next/image";
import { cn } from "@/lib/utils";

export default function BrandMark({
  size = 36,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <span
      className={cn("brand-mark relative inline-flex shrink-0 items-center justify-center", className)}
      style={{ width: size, height: size }}
    >
      <Image
        src="/brand/logo-light.png"
        alt="Christian Montesor logo"
        width={size}
        height={size}
        sizes="36px"
        loading="eager"
        className="brand-mark-light absolute inset-0 block h-full w-full object-contain"
      />
      <Image
        src="/brand/logo-dark.png"
        alt="Christian Montesor logo"
        width={size}
        height={size}
        sizes="36px"
        loading="eager"
        className="brand-mark-dark absolute inset-0 block h-full w-full object-contain"
      />
    </span>
  );
}
