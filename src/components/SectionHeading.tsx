import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({ title, align = "left", className }: SectionHeadingProps) {
  const alignment = align === "center" ? "items-center text-center" : "items-start text-left";

  return (
    <div
      data-reveal
      className={cn(
        "mb-12 flex flex-col gap-3 reveal-item",
        alignment,
        className
      )}
    >
      <span className="inline-block h-1 w-12 rounded-full bg-primary/70" aria-hidden />
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
        <span className="bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent">
          {title}
        </span>
      </h2>
    </div>
  );
}
