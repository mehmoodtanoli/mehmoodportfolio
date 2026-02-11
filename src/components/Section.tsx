import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionProps {
  id: string;
  title: string;
  eyebrow?: string;
  description?: string;
  align?: "left" | "center";
  children: ReactNode;
  className?: string;
}

const Section = ({
  id,
  title,
  eyebrow,
  description,
  align = "left",
  children,
  className,
}: SectionProps) => {
  const isCentered = align === "center";

  return (
    <section id={id} className={cn("py-20 md:py-28", className)}>
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className={cn("space-y-6", isCentered && "text-center")}>
          {eyebrow ? (
            <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
              {eyebrow}
            </p>
          ) : null}
          <h2 className="text-4xl md:text-6xl font-heading font-semibold text-foreground">
            {title}
          </h2>
          {description ? (
            <p
              className={cn(
                "text-lg text-muted-foreground max-w-2xl",
                isCentered && "mx-auto",
              )}
            >
              {description}
            </p>
          ) : null}
        </div>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
};

export default Section;
export type { SectionProps };
