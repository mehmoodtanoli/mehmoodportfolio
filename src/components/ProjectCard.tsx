import { buttonVariants } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  title: string;
  description: string;
  imageUrl?: string;
  liveUrl: string;
  repoUrl: string;
  tags: string[];
  status?: "completed" | "in-progress";
}

const ProjectCard = ({
  title,
  description,
  liveUrl,
  repoUrl,
  tags,
  status = "completed",
}: ProjectCardProps) => {
  const isCompleted = status === "completed";
  const statusColor = isCompleted
    ? "bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/30"
    : "bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/30";
  const statusLabel = isCompleted ? "Completed" : "In Progress";
  return (
    <Card className="overflow-hidden h-full flex flex-col">
      <CardContent className="p-6 sm:p-7 space-y-4 sm:space-y-5 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 sm:gap-3">
          <h3 className="text-lg sm:text-xl md:text-2xl font-heading font-semibold text-foreground flex-1">
            {title}
          </h3>
          <span
            className={cn(
              "rounded-full border px-2.5 sm:px-3 py-1 text-xs font-medium whitespace-nowrap",
              statusColor,
            )}
          >
            {statusLabel}
          </span>
        </div>
        <p className="text-sm sm:text-base leading-relaxed sm:leading-loose text-muted-foreground">
          {description}
        </p>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border/70 bg-background px-3 py-1 text-xs text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap gap-3">
          {liveUrl ? (
            <a
              className={cn(buttonVariants({ size: "sm" }))}
              href={liveUrl}
              target="_blank"
              rel="noreferrer"
            >
              Live
            </a>
          ) : (
            <button
              className={cn(
                buttonVariants({ size: "sm", variant: "secondary" }),
              )}
              disabled
            >
              Coming Soon
            </button>
          )}
          <a
            className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
            href={repoUrl}
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProjectCard;
export type { ProjectCardProps };
