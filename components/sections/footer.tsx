import { Mail, Phone } from "lucide-react";
import { SiGithub, SiWhatsapp } from "react-icons/si";
import { navLinks, profile } from "@/lib/data";
import { Container } from "@/components/ui/section";
import { EmailLink } from "@/components/ui/email-link";
import { Logo } from "@/components/ui/logo";

const YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden border-t border-line pt-16">
      <Container>
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <a href="#home" className="group inline-flex items-center gap-2.5">
              <Logo />
              <span className="font-display text-lg font-semibold">{profile.name}</span>
            </a>
            <p className="mt-4 leading-relaxed text-muted">
              {profile.role}. {profile.tagline}.
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="text-xs font-semibold uppercase tracking-wider text-subtle">Navigate</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-10 gap-y-2.5">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`} className="text-muted transition-colors hover:text-ink">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-subtle">Connect</p>
            <div className="mt-4 flex gap-2.5">
              <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="icon-btn">
                <SiGithub className="h-[1.05rem] w-[1.05rem]" aria-hidden />
              </a>
              <EmailLink aria-label={`Email ${profile.email}`} className="icon-btn">
                <Mail className="h-[1.05rem] w-[1.05rem]" aria-hidden />
              </EmailLink>
              <a
                href={profile.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="icon-btn"
              >
                <SiWhatsapp className="h-[1.05rem] w-[1.05rem]" aria-hidden />
              </a>
              <a href={profile.phoneHref} aria-label={`Call ${profile.phone}`} className="icon-btn">
                <Phone className="h-[1.05rem] w-[1.05rem]" aria-hidden />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-line py-7 text-sm text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {YEAR} {profile.name}. All rights reserved.
          </p>
          <p>
            Designed &amp; built with <span className="text-muted">Next.js</span>, <span className="text-muted">Tailwind CSS</span>{" "}
            &amp; <span className="text-muted">Motion</span>.
          </p>
        </div>
      </Container>

      <p
        aria-hidden
        className="pointer-events-none select-none whitespace-nowrap text-center font-display text-[18vw] font-bold leading-[0.8] tracking-tighter text-transparent [-webkit-text-stroke:1px_rgba(148,163,184,0.12)] lg:text-[13rem]"
      >
        AHMAD ALI
      </p>
    </footer>
  );
}
