import { cn } from "@/lib/utils";

type SectionLabelProps = {
  index: string;
  children: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
};

export function SectionLabel({
  index,
  children,
  tone = "light",
  className,
}: SectionLabelProps) {
  return (
    <div
      className={cn(
        "label-mono flex items-center gap-3",
        tone === "light" ? "text-ash" : "text-paper/60",
        className
      )}
    >
      <span
        className={cn(
          "rounded-full px-2 py-1 text-[10px]",
          tone === "light" ? "bg-ink text-acid" : "bg-acid text-ink"
        )}
      >
        {index}
      </span>
      <span
        className={cn(
          "h-px w-7",
          tone === "light" ? "bg-ink/25" : "bg-paper/25"
        )}
      />
      <span>{children}</span>
    </div>
  );
}
