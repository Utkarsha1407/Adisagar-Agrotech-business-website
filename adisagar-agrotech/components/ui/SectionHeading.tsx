import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "ink",
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "ink" | "ivory";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <Reveal>
          <div
            className={cn(
              "mb-4 flex items-center gap-3 label-mono",
              align === "center" && "justify-center",
              tone === "ivory" ? "text-gold-light" : "text-gold-dark"
            )}
          >
            <span className="diamond-divider" />
            {eyebrow}
          </div>
        </Reveal>
      )}
      <Reveal delay={0.08}>
        <h2
          className={cn(
            "font-display text-[2rem] leading-[1.15] tracking-tight sm:text-4xl lg:text-[2.75rem]",
            tone === "ivory" ? "text-ivory" : "text-ink"
          )}
        >
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.14}>
          <p
            className={cn(
              "mt-4 text-base leading-relaxed sm:text-lg",
              tone === "ivory" ? "text-ivory/75" : "text-ink-soft/85"
            )}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
