"use client";

import { useState, type FormEvent, type MouseEvent } from "react";
import { ArrowUpRight, Check, CircleAlert, Copy, LoaderCircle, Mail, MapPin, Phone, Send } from "lucide-react";
import { SiGithub, SiWhatsapp } from "react-icons/si";
import { profile } from "@/lib/data";
import { SITE_URL } from "@/lib/site";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeading } from "@/components/ui/section";
import { Glow } from "@/components/ui/glow";

/**
 * Messages are emailed to the inbox by FormSubmit (free, no account). It is switched on once by
 * clicking the activation link it emails after the first submission. Without JavaScript the
 * form posts to it directly.
 */
const FORM_AJAX_ENDPOINT = `https://formsubmit.co/ajax/${profile.email}`;
const FORM_POST_ENDPOINT = `https://formsubmit.co/${profile.email}`;

const inputClass =
  "w-full rounded-xl border border-line bg-white/[0.03] px-4 py-3 text-ink placeholder:text-subtle transition-[border-color,box-shadow,background-color] duration-300 hover:border-white/20 focus:border-indigo/70 focus:bg-white/[0.05] focus:shadow-[0_0_0_4px_rgba(129,140,248,0.15)] focus:outline-none";

type Fields = { name: string; email: string; message: string };
type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent" }
  | { kind: "whatsapp" }
  | { kind: "error"; fields: Fields };

function readFields(form: HTMLFormElement): Fields {
  const data = new FormData(form);
  const get = (key: string) => String(data.get(key) ?? "").trim();
  return { name: get("name"), email: get("email"), message: get("message") };
}

/** WhatsApp chat with the visitor's message already typed in. */
function whatsappLink({ name, email, message }: Fields) {
  const intro = `Hi Ahmad, I'm ${name}${email ? ` (${email})` : ""}. I found your portfolio.`;
  return `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(`${intro}\n\n${message}`)}`;
}

function mailtoLink({ name, email, message }: Fields) {
  const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
  const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
  return `mailto:${profile.email}?subject=${subject}&body=${body}`;
}

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const sending = status.kind === "sending";

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = readFields(form);

    // Spam bots fill in the hidden honeypot field: act as if it worked and drop the message.
    if (new FormData(form).get("_honey")) {
      setStatus({ kind: "sent" });
      return;
    }

    setStatus({ kind: "sending" });
    try {
      const response = await fetch(FORM_AJAX_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: fields.name,
          email: fields.email,
          message: fields.message,
          _subject: `New portfolio message from ${fields.name}`,
          _template: "table",
          _captcha: "false",
        }),
      });
      const result = (await response.json().catch(() => ({}))) as { success?: string | boolean };
      if (!response.ok || String(result.success) !== "true") throw new Error("Message not delivered");
      form.reset();
      setStatus({ kind: "sent" });
    } catch {
      setStatus({ kind: "error", fields });
    }
  }

  function handleWhatsApp(event: MouseEvent<HTMLAnchorElement>) {
    const form = event.currentTarget.closest("form");
    if (!form) return; // the plain link still opens a WhatsApp chat
    event.preventDefault();
    for (const key of ["name", "message"]) {
      const field = form.elements.namedItem(key) as HTMLInputElement | HTMLTextAreaElement | null;
      if (field && !field.checkValidity()) {
        field.reportValidity();
        return;
      }
    }
    window.open(whatsappLink(readFields(form)), "_blank", "noopener,noreferrer");
    setStatus({ kind: "whatsapp" });
  }

  const channels = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}`, Icon: Mail, tone: "text-cyan bg-cyan/10" },
    {
      label: "WhatsApp",
      value: "Chat with me on WhatsApp",
      href: profile.whatsappHref,
      Icon: SiWhatsapp,
      tone: "text-[#25D366] bg-[#25D366]/10",
      external: true,
    },
    { label: "Phone", value: profile.phone, href: profile.phoneHref, Icon: Phone, tone: "text-amber bg-amber/10" },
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
        description="Have a role or a project in mind? My inbox is always open, so feel free to reach out by email, WhatsApp, phone or the form below."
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

          <Reveal delay={0.36} x={-20} y={0}>
            <button type="button" onClick={copyEmail} className="btn btn-secondary w-full" aria-live="polite">
              {copied ? <Check className="h-4 w-4 text-emerald" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
              {copied ? "Email copied to clipboard" : "Copy email address"}
            </button>
          </Reveal>
        </div>

        <Reveal delay={0.1} x={20} y={0}>
          <form
            action={FORM_POST_ENDPOINT}
            method="POST"
            onSubmit={handleSubmit}
            className="relative overflow-hidden rounded-3xl border border-line bg-surface/70 p-6 sm:p-8"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(129,140,248,0.18),transparent_65%)]"
            />
            <h3 className="font-display text-2xl font-semibold tracking-tight">Send a message</h3>
            <p className="mt-2 text-sm text-muted">
              It goes straight to my inbox. Prefer WhatsApp? Send the same message there instead.
            </p>

            {/* Used only when JavaScript is off: the form then posts straight to FormSubmit. */}
            <input type="hidden" name="_subject" value="New portfolio message" />
            <input type="hidden" name="_template" value="table" />
            <input type="hidden" name="_next" value={`${SITE_URL}/#contact`} />
            {/* Honeypot: hidden from people, but spam bots fill it in. */}
            <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" />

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

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button type="submit" disabled={sending} className="btn btn-primary group w-full disabled:cursor-wait disabled:opacity-80 sm:w-auto">
                {sending ? (
                  <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden />
                ) : (
                  <Send
                    className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden
                  />
                )}
                {sending ? "Sending…" : "Send message"}
              </button>
              <a
                href={profile.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleWhatsApp}
                className="btn btn-whatsapp w-full sm:w-auto"
              >
                <SiWhatsapp className="h-4 w-4" aria-hidden />
                Send on WhatsApp
              </a>
            </div>

            <div role="status" aria-live="polite" className="mt-4 min-h-6 text-sm">
              {status.kind === "sent" ? (
                <p className="flex items-start gap-2 text-emerald">
                  <Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                  Thanks! Your message is in my inbox and I&apos;ll get back to you soon.
                </p>
              ) : null}
              {status.kind === "whatsapp" ? (
                <p className="flex items-start gap-2 text-emerald">
                  <SiWhatsapp className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                  WhatsApp should open with your message ready. Just tap send.
                </p>
              ) : null}
              {status.kind === "error" ? (
                <p className="flex items-start gap-2 text-amber">
                  <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                  <span>
                    Sorry, the message couldn&apos;t be sent right now. Please{" "}
                    <a
                      href={whatsappLink(status.fields)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-ink underline decoration-amber/60 underline-offset-4 hover:decoration-amber"
                    >
                      send it on WhatsApp
                    </a>{" "}
                    or{" "}
                    <a
                      href={mailtoLink(status.fields)}
                      className="font-semibold text-ink underline decoration-amber/60 underline-offset-4 hover:decoration-amber"
                    >
                      email it to me
                    </a>
                    .
                  </span>
                </p>
              ) : null}
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
