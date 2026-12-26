"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone, Send } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { profile } from "@/lib/data";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeading } from "@/components/ui/section";
import { Glow } from "@/components/ui/glow";

const inputClass =
  "w-full rounded-xl border border-line bg-white/[0.03] px-4 py-3 text-ink placeholder:text-subtle transition-[border-color,box-shadow,background-color] duration-300 hover:border-white/20 focus:border-indigo/70 focus:bg-white/[0.05] focus:shadow-[0_0_0_4px_rgba(129,140,248,0.15)] focus:outline-none";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const subject = `Portfolio enquiry from ${name}`;
    const body = `${message}\n\n${name}\n${email}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus("Your email app should open with the message ready to send.");
  }

  const channels = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}`, Icon: Mail, tone: "text-cyan bg-cyan/10" },
    { label: "Phone", value: profile.phone, href: profile.phoneHref, Icon: Phone, tone: "text-emerald bg-emerald/10" },
    {
      label: "GitHub",
      value: `github.com/${profile.githubHandle}`,
      href: profile.github,
      Icon: SiGithub,
      tone: "text-violet bg-violet/10",
      external: true,
    },
    { label: "Location", value: profile.location, Icon: MapPin, tone: "text-pink bg-pink/10" },
  ];

  return (
    <Section id="contact" className="pb-28">
      <Glow className="bottom-0 left-1/2 h-[36rem] w-[56rem] -translate-x-1/2 bg-[radial-gradient(ellipse,rgba(34,211,238,0.10),transparent_65%)]" />
      <SectionHeading
        index="06"
        eyebrow="Contact"
        title={
          <>
            Let&apos;s build something <span className="text-gradient">great together</span>.
          </>
        }
        description="Have a role or a project in mind? My inbox is always open, so feel free to reach out by email, phone or the form below."
      />

      <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-12">
        <div className="flex flex-col gap-4">
          {channels.map(({ label, value, href, Icon, tone, external }, i) => {
            const content = (
              <>
                <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl ${tone}`}>
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-subtle">{label}</span>
                  <span className="mt-0.5 block truncate font-medium text-ink">{value}</span>
                </span>
                {href ? (
                  <ArrowUpRight
                    className="h-5 w-5 shrink-0 text-subtle transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                    aria-hidden
                  />
                ) : null}
              </>
            );
            const cardClass =
              "group flex items-center gap-4 rounded-2xl border border-line bg-surface/70 p-4 transition-all duration-300";
            return (
              <Reveal key={label} delay={0.06 * i} x={-20} y={0}>
                {href ? (
                  <a
                    href={href}
                    className={`${cardClass} hover:-translate-y-0.5 hover:border-white/20 hover:bg-surface-2/80`}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    {content}
                  </a>
                ) : (
                  <div className={cardClass}>{content}</div>
                )}
              </Reveal>
            );
          })}

          <Reveal delay={0.3} x={-20} y={0}>
            <button
              type="button"
              onClick={copyEmail}
              className="btn btn-secondary w-full"
              aria-live="polite"
            >
              {copied ? <Check className="h-4 w-4 text-emerald" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
              {copied ? "Email copied to clipboard" : "Copy email address"}
            </button>
          </Reveal>
        </div>

        <Reveal delay={0.1} x={20} y={0}>
          <form
            onSubmit={handleSubmit}
            className="relative overflow-hidden rounded-3xl border border-line bg-surface/70 p-6 sm:p-8"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(129,140,248,0.18),transparent_65%)]"
            />
            <h3 className="font-display text-2xl font-semibold tracking-tight">Send a message</h3>
            <p className="mt-2 text-sm text-muted">This opens your email app with everything filled in.</p>

            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-ink/90">Your name</span>
                <input name="name" required autoComplete="name" placeholder="Jane Doe" className={inputClass} />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-ink/90">Your email</span>
                <input
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="jane@company.com"
                  className={inputClass}
                />
              </label>
            </div>
            <label className="mt-5 block">
              <span className="mb-2 block text-sm font-medium text-ink/90">Message</span>
              <textarea
                name="message"
                required
                rows={5}
                placeholder="Tell me about the role or project…"
                className={`${inputClass} resize-y`}
              />
            </label>
            <button type="submit" className="btn btn-primary group mt-6 w-full sm:w-auto">
              <Send className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              Send message
            </button>
            <p role="status" className="mt-4 min-h-5 text-sm text-emerald">
              {status}
            </p>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
