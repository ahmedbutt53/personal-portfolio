import { ArrowUpRight, ExternalLink } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { featuredProjects, moreProjects, profile, type FeaturedProject } from "@/lib/data";
import { icons } from "@/lib/icons";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";
import { Rich } from "@/components/ui/rich";
import { Section, SectionHeading } from "@/components/ui/section";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { TechChip } from "@/components/ui/tech-chip";
import { Glow } from "@/components/ui/glow";
import { ProjectDialog } from "@/components/ui/project-dialog";
import { ProjectDetailsBody } from "./project-details";
import { ProjectButtons } from "./project-links";
import { ProjectVisual } from "./project-visuals";

function FeaturedCard({ project, index }: { project: FeaturedProject; index: number }) {
  const reversed = index % 2 === 1;
  return (
    <article className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
      <Reveal x={reversed ? 40 : -40} y={0} className={cn(reversed && "lg:order-2")}>
        <ProjectVisual kind={project.visual} />
      </Reveal>

      <div className={cn(reversed && "lg:order-1")}>
        <Reveal>
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-gradient-to-r from-cyan/20 to-violet/20 px-3 py-1 text-xs font-semibold text-cyan ring-1 ring-cyan/30">
              {project.type}
            </span>
            <span className="font-mono text-xs text-subtle">0{index + 1} / Featured</span>
          </div>
          <h3 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">{project.title}</h3>
          <p className="mt-1.5 font-display text-lg font-medium text-ink/75">{project.subtitle}</p>
          <p className="mt-4 text-lg leading-relaxed text-muted">{project.summary}</p>
        </Reveal>

        <Reveal delay={0.08}>
          <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
            {project.highlights.map(({ icon, label }) => {
              const Icon = icons[icon];
              return (
                <li
                  key={label}
                  className="flex items-center gap-2.5 rounded-xl border border-line bg-white/[0.025] px-3 py-2.5 text-sm font-medium text-ink/90"
                >
                  <Icon className="h-4 w-4 shrink-0 text-cyan" aria-hidden />
                  {label}
                </li>
              );
            })}
          </ul>
        </Reveal>

        <Reveal delay={0.12}>
          <ul className="mt-6 space-y-3">
            {project.bullets.map((bullet) => (
              <li key={bullet} className="relative pl-6 leading-relaxed text-muted">
                <span
                  aria-hidden
                  className="absolute left-0 top-[0.6rem] h-1.5 w-3 rounded-full bg-gradient-to-r from-cyan to-violet"
                />
                <Rich text={bullet} />
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.16}>
          <p className="mt-7 text-xs font-semibold uppercase tracking-wider text-subtle">Technologies</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.stack.map((id) => (
              <TechChip key={id} id={id} size="md" />
            ))}
          </div>
          <div className="mt-8">
            <ProjectButtons
              links={project.links}
              title={project.title}
              compact
              sourceLabel="Code"
              details={
                <ProjectDialog
                  slug={project.details.slug}
                  eyebrow={project.type}
                  title={project.title}
                  subtitle={project.subtitle}
                  compact
                >
                  <ProjectDetailsBody title={project.title} details={project.details} links={project.links} />
                </ProjectDialog>
              }
            />
          </div>
        </Reveal>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <Section id="projects">
      <Glow className="left-1/2 top-40 h-[40rem] w-[40rem] -translate-x-1/2 bg-[radial-gradient(circle,rgba(167,139,250,0.10),transparent_65%)]" />
      <SectionHeading
        index="05"
        eyebrow="Projects"
        title={
          <>
            Selected work, <span className="text-gradient">built end to end</span>.
          </>
        }
        description="From an AI-powered, multi-branch vehicle service hub to a role-based client platform, each built across the full stack. Open any project for the full details."
      />

      <div className="space-y-24 sm:space-y-32">
        {featuredProjects.map((project, i) => (
          <FeaturedCard key={project.title} project={project} index={i} />
        ))}
      </div>

      <div className="mt-28 sm:mt-36">
        <Reveal>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-sm text-cyan">More builds</p>
              <h3 className="mt-2 font-display text-3xl font-bold tracking-tight">Other projects I&apos;ve shipped</h3>
            </div>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-ink"
            >
              <SiGithub className="h-4 w-4" aria-hidden />
              github.com/{profile.githubHandle}
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden
              />
            </a>
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {moreProjects.map((project, i) => (
            <Reveal key={project.title} delay={0.08 * i} className="h-full">
              <SpotlightCard className="group flex h-full flex-col overflow-hidden p-3">
                <ProjectVisual kind={project.visual} size="sm" />
                <div className="flex flex-1 flex-col px-3 pb-3 pt-6">
                  <h4 className="font-display text-xl font-semibold tracking-tight">{project.title}</h4>
                  <p className="mt-3 leading-relaxed text-muted">{project.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((id) => (
                      <TechChip key={id} id={id} />
                    ))}
                  </div>
                  <div className="mt-auto pt-6">
                    <div className="border-t border-line pt-5">
                      <div className="flex min-h-[2.6rem] items-center justify-between gap-3">
                        <ProjectDialog slug={project.details.slug} eyebrow={project.type} title={project.title} compact>
                          <ProjectDetailsBody title={project.title} details={project.details} links={project.links} />
                        </ProjectDialog>
                        <div className="flex items-center gap-2">
                          {project.links.live ? (
                            <a
                              href={project.links.live}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Open the live demo of ${project.title} in a new tab`}
                              title="Live demo"
                              className="icon-btn"
                            >
                              <ExternalLink className="h-[1.05rem] w-[1.05rem]" aria-hidden />
                            </a>
                          ) : null}
                          {project.links.source ? (
                            <a
                              href={project.links.source}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`View the source code of ${project.title} on GitHub`}
                              title="Source code on GitHub"
                              className="icon-btn"
                            >
                              <SiGithub className="h-[1.05rem] w-[1.05rem]" aria-hidden />
                            </a>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
