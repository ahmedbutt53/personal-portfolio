import type { ReactNode } from "react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { SiGithub } from "react-icons/si";
import type { ProjectLinks } from "@/lib/data";
import { cn } from "@/lib/utils";

/** Live demo and source code buttons, with an optional "View details" button between them. */
export function ProjectButtons({
  links,
  title,
  compact = false,
  details,
  sourceLabel = "Source code",
}: {
  links: ProjectLinks;
  title: string;
  compact?: boolean;
  details?: ReactNode;
  /** Shorter label for tight spaces such as project cards. */
  sourceLabel?: string;
}) {
  if (!links.live && !links.source && !details) return null;
  return (
    <div className="flex flex-wrap gap-3">
      {links.live ? (
        <a
          href={links.live}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open the live demo of ${title} in a new tab`}
          className={cn("btn btn-primary group", compact && "btn-sm")}
        >
          <ExternalLink className="h-4 w-4" aria-hidden />
          Live demo
        </a>
      ) : null}
      {details}
      {links.source ? (
        <a
          href={links.source}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View the source code of ${title} on GitHub`}
          className={cn("btn btn-secondary group", compact && "btn-sm")}
        >
          <SiGithub className="h-4 w-4" aria-hidden />
          {sourceLabel}
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden
          />
        </a>
      ) : null}
    </div>
  );
}
