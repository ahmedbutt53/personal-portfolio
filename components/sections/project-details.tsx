import type { CSSProperties, ReactNode } from "react";
import type { ProjectDetails, ProjectLinks } from "@/lib/data";
import { icons } from "@/lib/icons";
import { cn } from "@/lib/utils";
import { Rich } from "@/components/ui/rich";
import { ProjectButtons } from "./project-links";

/** Position in the staggered entrance animation of the dialog content. */
const step = (index: number) => ({ "--i": index }) as CSSProperties;

function Heading({ children }: { children: ReactNode }) {
  return (
    <h3 className="flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cyan">
      {children}
      <span aria-hidden className="h-px flex-1 bg-gradient-to-r from-cyan/40 to-transparent" />
    </h3>
  );
}

/** The write-up inside a project's "View details" dialog. */
export function ProjectDetailsBody({
  title,
  details,
  links,
}: {
  title: string;
  details: ProjectDetails;
  links: ProjectLinks;
}) {
  const oddGroups = details.features.length % 2 === 1;

  return (
    <div className="space-y-10">
      <p className="dialog-item text-base leading-relaxed text-muted sm:text-lg" style={step(0)}>
        {details.overview}
      </p>

      <dl className="dialog-item grid grid-cols-[repeat(auto-fit,minmax(min(100%,9.5rem),1fr))] gap-3" style={step(1)}>
        {details.facts.map(({ label, value }) => (
          <div key={label} className="rounded-2xl border border-line bg-white/[0.025] px-4 py-3.5">
            <dt className="text-[0.7rem] font-semibold uppercase tracking-wider text-subtle">{label}</dt>
            <dd className="mt-1 text-sm font-medium leading-snug text-ink/90">{value}</dd>
          </div>
        ))}
      </dl>

      <section className="dialog-item" style={step(2)}>
        <Heading>Key features</Heading>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {details.features.map((group, index) => {
            const Icon = icons[group.icon];
            return (
              <div
                key={group.title}
                className={cn(
                  "rounded-2xl border border-line bg-white/[0.025] p-5 transition-colors duration-300 hover:border-white/15 hover:bg-white/[0.04]",
                  oddGroups && index === details.features.length - 1 && "md:col-span-2",
                )}
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-cyan/10 text-cyan ring-1 ring-cyan/20">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h4 className="font-display text-lg font-semibold tracking-tight">{group.title}</h4>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {group.items.map((item) => (
                    <li key={item} className="relative pl-5 text-[0.95rem] leading-relaxed text-muted">
                      <span
                        aria-hidden
                        className="absolute left-0 top-[0.62rem] h-1.5 w-1.5 rounded-full bg-gradient-to-r from-cyan to-violet"
                      />
                      <Rich text={item} />
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <section className="dialog-item" style={step(3)}>
        <Heading>How it works</Heading>
        <ol className="mt-5 space-y-4">
          {details.workflow.map((text, index) => (
            <li key={text} className="relative flex gap-4">
              {index < details.workflow.length - 1 ? (
                <span
                  aria-hidden
                  className="absolute -bottom-4 left-4 top-9 w-px bg-gradient-to-b from-cyan/35 to-white/5"
                />
              ) : null}
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-cyan/30 bg-cyan/10 font-mono text-xs font-semibold text-cyan">
                {index + 1}
              </span>
              <p className="pt-1 leading-relaxed text-muted">
                <Rich text={text} />
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section className="dialog-item" style={step(4)}>
        <Heading>Tech stack</Heading>
        <dl className="mt-5 space-y-4">
          {details.stackByLayer.map(({ layer, items }) => (
            <div key={layer} className="grid gap-2 sm:grid-cols-[9.5rem_1fr] sm:items-start">
              <dt className="pt-1.5 text-xs font-semibold uppercase tracking-wider text-subtle">{layer}</dt>
              <dd className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-line bg-white/[0.03] px-3 py-1 text-sm text-ink/85 transition-colors duration-300 hover:border-cyan/40 hover:text-ink"
                  >
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="dialog-item flex flex-wrap items-center gap-4 border-t border-line pt-6" style={step(5)}>
        <ProjectButtons links={links} title={title} compact />
        <button type="button" data-dialog-close className="btn btn-secondary btn-sm ml-auto">
          Close
        </button>
      </div>
    </div>
  );
}
