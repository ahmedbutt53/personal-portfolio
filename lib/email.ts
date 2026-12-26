import { profile } from "./data";

export interface EmailDraft {
  subject?: string;
  body?: string;
}

function query(params: Record<string, string | undefined>) {
  return Object.entries(params)
    .filter((entry): entry is [string, string] => Boolean(entry[1]))
    .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
    .join("&");
}

/** Gmail's "New message" window in the browser, addressed to me. Used on computers. */
export function gmailComposeUrl({ subject, body }: EmailDraft = {}) {
  return `https://mail.google.com/mail/?${query({ view: "cm", fs: "1", to: profile.email, su: subject, body })}`;
}

/** A mailto: link, which opens the phone's mail app (Gmail on most Android phones). */
export function mailtoUrl({ subject, body }: EmailDraft = {}) {
  const params = query({ subject, body });
  return `mailto:${profile.email}${params ? `?${params}` : ""}`;
}

/** Phones and tablets write email in their mail app; computers use Gmail in the browser. */
export function prefersMailApp() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(pointer: coarse)").matches || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
}

/** Starts an email to me: Gmail in a new tab on computers, the mail app on phones. */
export function openEmailDraft(draft: EmailDraft = {}) {
  if (prefersMailApp()) window.location.href = mailtoUrl(draft);
  else window.open(gmailComposeUrl(draft), "_blank", "noopener,noreferrer");
}
