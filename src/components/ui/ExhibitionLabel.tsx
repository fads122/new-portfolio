import { cn } from "@/lib/utils";

type Props = {
  room: string;
  title: string;
  className?: string;
  tone?: "light" | "dark";
};

/** Small museum-wall label: "ROOM 02 ——— THE ARTIST BEHIND THE CODE" */
export default function ExhibitionLabel({ room, title, className, tone = "light" }: Props) {
  return (
    <p
      data-fade
      className={cn(
        "label-mono flex items-center gap-4",
        tone === "light" ? "text-muted" : "text-paper/55",
        className,
      )}
    >
      <span className={tone === "light" ? "text-ink" : "text-paper"}>{room}</span>
      <span
        aria-hidden
        className={cn("h-px w-10 md:w-16", tone === "light" ? "bg-ink/30" : "bg-paper/30")}
      />
      <span>{title}</span>
    </p>
  );
}
