import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean;
}

const Card = ({ className, hoverable = false, ...props }: CardProps) => (
  <div
    className={cn(
      "rounded-2xl border border-border/70 bg-card/90 shadow-sm backdrop-blur",
      hoverable && "transition-all hover:-translate-y-1 hover:shadow-lg",
      className,
    )}
    {...props}
  />
);

const CardHeader = ({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("px-6 pt-6", className)} {...props} />
);

const CardTitle = ({
  className,
  ...props
}: HTMLAttributes<HTMLHeadingElement>) => (
  <h3 className={cn("text-lg font-semibold", className)} {...props} />
);

const CardDescription = ({
  className,
  ...props
}: HTMLAttributes<HTMLParagraphElement>) => (
  <p className={cn("text-sm text-muted-foreground", className)} {...props} />
);

const CardContent = ({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("px-6 pb-6", className)} {...props} />
);

const CardFooter = ({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("px-6 pb-6 pt-2", className)} {...props} />
);

const CardEyebrow = ({
  className,
  ...props
}: HTMLAttributes<HTMLParagraphElement>) => (
  <p
    className={cn(
      "text-xs uppercase tracking-[0.2em] text-muted-foreground",
      className,
    )}
    {...props}
  />
);

const CardBadge = ({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLSpanElement>) => (
  <span
    className={cn(
      "rounded-full border border-border/70 bg-muted/60 px-3 py-1 text-xs font-medium text-muted-foreground",
      className,
    )}
    {...props}
  >
    {children}
  </span>
);

export {
  Card,
  CardBadge,
  CardContent,
  CardDescription,
  CardEyebrow,
  CardFooter,
  CardHeader,
  CardTitle,
};
export type { CardProps };
