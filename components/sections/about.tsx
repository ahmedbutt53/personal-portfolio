import { Briefcase, CircleCheck, GraduationCap, MapPin } from "lucide-react";
import { coreStrengths, education, profile, stats } from "@/lib/data";
import { Counter } from "@/components/ui/counter";
import { Reveal } from "@/components/ui/reveal";
import { Rich } from "@/components/ui/rich";
import { Section, SectionHeading } from "@/components/ui/section";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { Glow } from "@/components/ui/glow";

export function About() {
  return (
    <Section id="about">
      <Glow className="right-0 top-20 h-[30rem] w-[30rem] bg-[radial-gradient(circle,rgba(34,211,238,0.10),transparent_65%)]" />
      <SectionHeading
        index="01"
        eyebrow="About me"
        title={
          <>
            Engineering <span className="text-gradient">fast, secure &amp; scalable</span> web applications.
          </>
        }
      />

      <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-14">
        <div>
          {profile.summary.map((paragraph, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <p className="mb-6 text-lg leading-[1.85] text-muted text-pretty">
                <Rich text={paragraph} />
              </p>
            </Reveal>
          ))}

          <Reveal delay={0.15}>
            <h3 className="mb-5 mt-10 font-display text-xl font-semibold">Core strengths</h3>
          </Reveal>
          <ul className="grid gap-3 sm:grid-cols-2">
            {coreStrengths.map((strength, i) => (
              <li key={strength}>
                <Reveal delay={0.05 * i} y={16}>
                  <div className="group flex items-center gap-3 rounded-2xl border border-line bg-white/[0.02] px-4 py-3.5 transition-all duration-300 hover:border-cyan/40 hover:bg-cyan/[0.06]">
                    <CircleCheck
                      className="h-5 w-5 shrink-0 text-cyan transition-transform duration-300 group-hover:scale-110"
                      aria-hidden
                    />
                    <span className="text-[0.95rem] font-medium text-ink/90">{strength}</span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-5">
          <Reveal x={24} y={0}>
            <SpotlightCard className="p-6 sm:p-7" glow="rgba(167, 139, 250, 0.16)">
              <div className="flex items-start gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-violet-400 to-fuchsia-500 text-white shadow-lg shadow-fuchsia-500/25">
                  <GraduationCap className="h-6 w-6" aria-hidden />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-subtle">Education</p>
                  <h3 className="mt-1.5 font-display text-lg font-semibold leading-snug">{education.degree}</h3>
                  <p className="mt-1 text-muted">{education.school}</p>
                  <span className="mt-3 inline-flex rounded-full border border-violet/30 bg-violet/10 px-3 py-1 font-mono text-xs text-violet">
                    {education.period}
                  </span>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          <Reveal x={24} y={0} delay={0.08}>
            <div className="grid grid-cols-3 gap-3">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-line bg-surface/70 px-3 py-5 text-center transition-colors duration-300 hover:border-white/15"
                >
                  <p className="font-display text-3xl font-bold text-ink sm:text-4xl">
                    <span className="text-gradient">
                      <Counter value={stat.value} suffix={stat.suffix} />
                    </span>
                  </p>
                  <p className="mt-2 text-xs leading-snug text-muted sm:text-sm">{stat.label}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal x={24} y={0} delay={0.16}>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <div className="flex items-center gap-3 rounded-2xl border border-line bg-surface/70 p-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-emerald/15 text-emerald">
                  <Briefcase className="h-5 w-5" aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-subtle">Currently</p>
                  <p className="text-sm font-semibold">
                    {profile.current.title} · {profile.current.company}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-line bg-surface/70 p-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-pink/15 text-pink">
                  <MapPin className="h-5 w-5" aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-subtle">Based in</p>
                  <p className="text-sm font-semibold">{profile.location}</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
