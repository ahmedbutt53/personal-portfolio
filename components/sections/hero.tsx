"use client";

import Image from "next/image";
import { motion, type Variants } from "motion/react";
import { ArrowRight, Briefcase, Download, Mail, MapPin, Phone } from "lucide-react";
import { SiGithub, SiWhatsapp } from "react-icons/si";
import { profile } from "@/lib/data";
import { asset } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/section";
import { EmailLink } from "@/components/ui/email-link";
import { TechIcon } from "@/components/ui/tech-icon";
import { Typewriter } from "@/components/ui/typewriter";
import { tech, type TechKey } from "@/lib/tech";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } },
};

const floatingTech: { id: TechKey; className: string; delay: string }[] = [
  { id: "nextjs", className: "-left-6 top-10 sm:-left-12", delay: "0s" },
  { id: "firebase", className: "-right-5 top-24 sm:-right-12", delay: "-1.5s" },
  { id: "react", className: "-left-8 bottom-32 hidden sm:flex sm:-left-14", delay: "-3s" },
  { id: "flutter", className: "-right-6 bottom-40 hidden sm:flex sm:-right-14", delay: "-4.5s" },
  { id: "n8n", className: "right-8 -top-5 hidden lg:flex", delay: "-2.2s" },
];

const contactLinks = [
  { label: "GitHub", href: profile.github, Icon: SiGithub, external: true },
  { label: `Email ${profile.email}`, Icon: Mail, email: true },
  { label: "Chat on WhatsApp", href: profile.whatsappHref, Icon: SiWhatsapp, external: true },
  { label: `Call ${profile.phone}`, href: profile.phoneHref, Icon: Phone, external: false },
];

function HeroBackground() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="bg-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black_20%,transparent_75%)]" />
      <div className="absolute -left-[10%] -top-[20%] h-[42rem] w-[42rem] animate-aurora rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.32),transparent_62%)]" />
      <div className="absolute -right-[12%] top-[5%] h-[38rem] w-[38rem] animate-aurora rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.22),transparent_62%)] [animation-delay:-7s]" />
      <div className="absolute bottom-[-25%] left-[30%] h-[36rem] w-[36rem] animate-aurora rounded-full bg-[radial-gradient(circle,rgba(244,114,182,0.16),transparent_62%)] [animation-delay:-14s]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />
    </div>
  );
}

function Portrait() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92, rotate: -2 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-[min(78vw,340px)] sm:w-[360px] lg:w-[390px]"
    >
      {/* glow */}
      <div className="absolute -inset-10 rounded-full bg-[radial-gradient(circle,rgba(129,140,248,0.35),transparent_65%)] blur-2xl" />
      {/* rotating gradient border */}
      <div className="ring-spin -inset-[3px] rounded-[2.1rem] opacity-90" />
      <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-surface">
        <Image
          src={asset(profile.photo)}
          alt={`Portrait of ${profile.name}`}
          fill
          priority
          sizes="(min-width: 1024px) 390px, (min-width: 640px) 360px, 78vw"
          className="object-cover transition-transform duration-[1.2s] ease-out hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-bg/90 via-bg/30 to-transparent" />
      </div>

      {floatingTech.map(({ id, className, delay }) => (
        <div
          key={id}
          className={cn(
            "glass absolute flex animate-float items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-ink shadow-lg shadow-black/30 sm:text-sm",
            className,
          )}
          style={{ animationDelay: delay }}
        >
          <TechIcon id={id} className="h-4 w-4" />
          {id === "react" ? "React" : tech[id].label}
        </div>
      ))}

      <div className="glass absolute -bottom-6 left-1/2 flex w-max -translate-x-1/2 items-center gap-3 rounded-2xl px-4 py-3 shadow-xl shadow-black/40">
        <span className="relative grid h-10 w-10 place-items-center rounded-xl bg-emerald/15 text-emerald">
          <Briefcase className="h-5 w-5" aria-hidden />
          <span className="absolute -right-0.5 -top-0.5 flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald opacity-60" />
            <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-surface bg-emerald" />
          </span>
        </span>
        <span className="text-left">
          <span className="block text-[0.7rem] font-medium uppercase tracking-wider text-subtle">Currently</span>
          <span className="block text-sm font-semibold text-ink">
            {profile.current.title} @ {profile.current.company}
          </span>
        </span>
      </div>
    </motion.div>
  );
}

export function Hero() {
  return (
    <section id="home" className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-24 pt-32 sm:pt-36 lg:pb-20">
      <HeroBackground />
      <Container className="grid items-center gap-16 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10">
        <motion.div variants={container} initial="hidden" animate="show" className="text-center lg:text-left">
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-emerald/30 bg-emerald/10 px-4 py-1.5 text-sm font-medium text-emerald">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald opacity-70" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald" />
              </span>
              Open to new opportunities
            </span>
          </motion.div>

          <motion.p variants={item} className="mt-8 font-mono text-base text-muted sm:text-lg">
            Hi there, I&apos;m
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-2 font-display text-[3.4rem] font-bold leading-[0.95] tracking-tight sm:text-7xl lg:text-[5.6rem]"
          >
            <span className="text-gradient">{profile.name}</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-5 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl lg:text-[2.1rem]"
          >
            {profile.role}
          </motion.p>

          <motion.p variants={item} className="mt-4 min-h-[1.75rem] font-mono text-base text-muted sm:text-lg">
            <span className="text-cyan">&gt;</span> I build <Typewriter words={profile.building} className="text-ink" />
          </motion.p>

          <motion.p
            variants={item}
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted text-pretty sm:text-lg lg:mx-0"
          >
            <span className="font-medium text-ink">{profile.tagline}.</span> {profile.heroIntro}
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center justify-center gap-3 sm:gap-4 lg:justify-start">
            <a href="#projects" className="btn btn-primary group">
              View my work
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
            </a>
            <a href={asset(profile.cv)} download="Ahmad_Ali_CV.pdf" className="btn btn-secondary group">
              <Download className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden />
              Download CV
            </a>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-9 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 lg:justify-start"
          >
            <div className="flex items-center gap-2.5">
              {contactLinks.map(({ label, href, Icon, external, email }) => {
                const icon = <Icon className="h-[1.05rem] w-[1.05rem]" aria-hidden />;
                return email ? (
                  <EmailLink key={label} aria-label={label} title={label} className="icon-btn">
                    {icon}
                  </EmailLink>
                ) : (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    title={label}
                    className="icon-btn"
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    {icon}
                  </a>
                );
              })}
            </div>
            <span className="hidden h-6 w-px bg-line sm:block" aria-hidden />
            <span className="inline-flex items-center gap-2 text-sm text-muted">
              <MapPin className="h-4 w-4 text-pink" aria-hidden />
              {profile.location}
            </span>
          </motion.div>
        </motion.div>

        <Portrait />
      </Container>

      <a
        href="#about"
        aria-label="Scroll to About section"
        className="group absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-subtle transition-colors hover:text-ink [@media(min-height:760px)]:lg:flex"
      >
        <span className="flex h-9 w-6 justify-center rounded-full border border-white/20 pt-2 transition-colors group-hover:border-white/40">
          <span className="h-2 w-1 animate-scroll-dot rounded-full bg-cyan" />
        </span>
        Scroll
      </a>
    </section>
  );
}
