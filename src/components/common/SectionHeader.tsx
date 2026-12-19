import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
  as?: "h1" | "h2";
  align?: "center" | "left";
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  className,
  as = "h2",
  align = "center",
}: SectionHeaderProps) {
  const Heading = as;
  const centered = align === "center";

  return (
    <div
      className={cn(
        centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl text-left",
        className
      )}
    >
      {eyebrow && (
        <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-primary">
          {eyebrow}
        </p>
      )}
      <Heading
        className={cn(
          "font-display font-bold tracking-tight text-heading",
          as === "h1" ? "text-3xl sm:text-4xl" : "text-[32px] leading-tight",
          centered ? "devfolio-section-bar" : "devfolio-left-bar"
        )}
      >
        {title}
      </Heading>
      {description && (
        <p className="mt-5 text-[15px] leading-relaxed text-foreground">
          {description}
        </p>
      )}
    </div>
  );
}
