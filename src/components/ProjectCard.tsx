import { cn } from "@/lib/utils";

interface ProjectCardProps {
  title: string;
  description: string;
  imageUrl?: string;
  liveUrl: string;
  repoUrl: string;
  caseStudyUrl?: string;
  tags: string[];
  status?: "completed" | "in-progress";
}

const ProjectCard = ({
  title,
  description,
  imageUrl,
  liveUrl,
  repoUrl,
  caseStudyUrl,
  tags,
  status = "completed",
}: ProjectCardProps) => {
  const isCompleted = status === "completed";
  const statusColor = isCompleted
    ? "bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/30"
    : "bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/30";
  const statusLabel = isCompleted ? "Completed" : "In Progress";
  return (
    <article className="project-card">
      {imageUrl ? <img className="project-image" src={imageUrl} alt={`${title} project preview`} loading="lazy" decoding="async" /> : null}
      <div className="project-content">
        <div className="flex items-start justify-between gap-2 sm:gap-3">
          <h3 className="project-title">
            {title}
          </h3>
          <span
            className={cn(
              "project-status",
              statusColor,
            )}
          >
            {statusLabel}
          </span>
        </div>
        <p className="project-description">
          {description}
        </p>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="tech-tag"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap gap-3">
          {caseStudyUrl ? (
            <a className="project-link project-link-live" href={caseStudyUrl}>
              Case study <span aria-hidden="true">↗</span>
            </a>
          ) : null}
          {liveUrl ? (
            <a
              className="project-link project-link-live"
              href={liveUrl}
              target="_blank"
              rel="noreferrer"
            >
              Live
            </a>
          ) : !caseStudyUrl ? (
            <button
              className="project-link project-link-disabled"
              disabled
            >
              Coming Soon
            </button>
          ) : null}
          {repoUrl ? (
            <a
              className="project-link"
              href={repoUrl}
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
export type { ProjectCardProps };
