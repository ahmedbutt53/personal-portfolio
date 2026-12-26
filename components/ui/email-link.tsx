"use client";

import { useSyncExternalStore, type ComponentPropsWithoutRef } from "react";
import { gmailComposeUrl, mailtoUrl, prefersMailApp, type EmailDraft } from "@/lib/email";

function subscribe(onChange: () => void) {
  const query = window.matchMedia("(pointer: coarse)");
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/** True on phones and tablets, where email opens in the mail app instead of Gmail in the browser. */
export function usePrefersMailApp() {
  return useSyncExternalStore(subscribe, prefersMailApp, () => false);
}

type EmailLinkProps = Omit<ComponentPropsWithoutRef<"a">, "href" | "target" | "rel"> & EmailDraft;

/** A link that starts an email to me: Gmail's compose window in a new tab on computers, the mail app on phones. */
export function EmailLink({ subject, body, ...props }: EmailLinkProps) {
  const mailApp = usePrefersMailApp();
  if (mailApp) return <a href={mailtoUrl({ subject, body })} {...props} />;
  return <a href={gmailComposeUrl({ subject, body })} target="_blank" rel="noopener noreferrer" {...props} />;
}
