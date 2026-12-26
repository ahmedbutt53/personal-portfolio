import { skillGroups } from "@/lib/data";
import { icons } from "@/lib/icons";
import { tech, type TechKey } from "@/lib/tech";
import { cn } from "@/lib/utils";
import { Marquee } from "@/components/ui/marquee";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { TechIcon } from "@/components/ui/tech-icon";
import { Glow } from "@/components/ui/glow";

function MarqueeItem({ id }: { id: TechKey }) {
  return (
    <span className="flex items-center gap-2.5 rounded-2xl border border-line bg-surface/80 px-5 py-3 text-sm font-semibold text-ink/90 transition-colors duration-300 hover:border-white/20 hover:text-white">
      <TechIcon id={id} className="h-5 w-5" />
      {tech[id].label}
    </span>
  );
}

const half = Math.ceil(skillGroups.length / 2);
const rowOne = skillGroups.slice(0, half).flatMap((group) => group.items);
const rowTwo = skillGroups.slice(half).flatMap((group) => group.items);

export function Skills() {
  return (
    <section id="skills" className="relative isolate py-24 sm:py-32">
      <Glow className="left-0 top-1/3 h-[34rem] w-[34rem] bg-[radial-gradient(circle,rgba(129,140,248,0.12),transparent_65%)]" />
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="03"
          eyebrow="Tech stack"
          title={
            <>
              The tools I use to <span className="text-gradient">ship</span>.
            </>
          }
          description="Languages, frameworks and platforms I've used in production work, client projects and my final year project."
        />
      </div>

      {/* Decorative: the grouped grid below lists the same technologies for screen readers. */}
      <Reveal y={20}>
        <div aria-hidden className="space-y-4">
          <Marquee duration="55s">
            {rowOne.map((id) => (
              <MarqueeItem key={id} id={id} />
            ))}
          </Marquee>
          <Marquee duration="50s" reverse>
            {rowTwo.map((id) => (
              <MarqueeItem key={id} id={id} />
            ))}
          </Marquee>
        </div>
      </Reveal>

      <div className="mx-auto mt-16 grid w-full max-w-6xl gap-5 px-5 sm:px-8 md:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((group, i) => {
          const Icon = icons[group.icon];
          return (
            <Reveal
              key={group.title}
              delay={0.05 * i}
              className={cn("h-full", group.items.length > 7 && "md:col-span-2")}
            >
              <SpotlightCard className="group h-full p-6">
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-white/[0.04] text-cyan transition-colors duration-300 group-hover:border-cyan/40 group-hover:bg-cyan/10">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <h3 className="font-display text-lg font-semibold">{group.title}</h3>
                  </div>
                  <span className="font-mono text-xs text-subtle">{String(group.items.length).padStart(2, "0")}</span>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((id) => (
                    <li
                      key={id}
                      className="flex items-center gap-2 rounded-xl border border-line bg-white/[0.025] px-3 py-2 text-sm text-ink/85 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
                    >
                      <TechIcon id={id} className="h-4 w-4 shrink-0" />
                      {tech[id].label}
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
