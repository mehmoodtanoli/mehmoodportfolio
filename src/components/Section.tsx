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
    <section id={id} className={cn("content-section", className)}>
      <div className="section-wrap">
        <div className={cn("section-heading", isCentered && "text-center")}>
          {eyebrow ? (
            <p className="eyebrow">
              {eyebrow}
            </p>
          ) : null}
          <h2 className="section-title">
            {title}
          </h2>
          {description ? (
            <p
              className={cn(
                "section-description",
                isCentered && "mx-auto",
              )}
            >
              {description}
            </p>
          ) : null}
        </div>
        <div className="section-content">{children}</div>
      </div>
    </section>
  );
};

export default Section;
export type { SectionProps };
