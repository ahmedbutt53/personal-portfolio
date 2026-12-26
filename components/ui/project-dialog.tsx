"use client";

import { useEffect, useRef, type MouseEvent, type PointerEvent, type ReactNode, type SyntheticEvent } from "react";
import { BookOpen, X } from "lucide-react";
import { cn } from "@/lib/utils";

/** Matches the closing animation in globals.css. */
const CLOSE_MS = 220;

/**
 * "View details" button that opens a project's write-up in a modal dialog.
 * The write-up itself is rendered on the server and passed in as children, so it is part of the
 * page's HTML. Closes with Esc, the close buttons or a click outside the panel.
 */
export function ProjectDialog({
  slug,
  eyebrow,
  title,
  subtitle,
  compact = false,
  children,
}: {
  slug: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  compact?: boolean;
  children: ReactNode;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const pressedOutside = useRef(false);
  const id = `project-${slug}`;

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  function open() {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    window.clearTimeout(closeTimer.current);
    delete dialog.dataset.closing;
    dialog.showModal();
    panelRef.current?.scrollTo({ top: 0 });
  }

  function close() {
    const dialog = dialogRef.current;
    if (!dialog?.open || dialog.dataset.closing !== undefined) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      dialog.close();
      return;
    }
    dialog.dataset.closing = "";
    closeTimer.current = window.setTimeout(() => dialog.close(), CLOSE_MS);
  }

  // Runs however the dialog was closed, including by the browser itself.
  function handleClose() {
    window.clearTimeout(closeTimer.current);
    const dialog = dialogRef.current;
    if (dialog) delete dialog.dataset.closing;
    const active = document.activeElement;
    if (!active || active === document.body) triggerRef.current?.focus({ preventScroll: true });
  }

  // Esc: play the closing animation instead of closing at once.
  function handleCancel(event: SyntheticEvent<HTMLDialogElement>) {
    event.preventDefault();
    close();
  }

  function handlePointerDown(event: PointerEvent<HTMLDialogElement>) {
    pressedOutside.current = event.target === event.currentTarget;
  }

  function handleClick(event: MouseEvent<HTMLDialogElement>) {
    const outside = event.target === event.currentTarget && pressedOutside.current;
    const closeButton = (event.target as Element).closest("[data-dialog-close]");
    if (outside || closeButton) close();
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        aria-controls={id}
        aria-label={`View details of ${title}`}
        className={cn("btn btn-details group", compact && "btn-sm")}
      >
        <BookOpen className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-6" aria-hidden />
        View details
      </button>

      <dialog
        ref={dialogRef}
        id={id}
        aria-labelledby={`${id}-title`}
        className="project-dialog"
        onCancel={handleCancel}
        onClose={handleClose}
        onPointerDown={handlePointerDown}
        onClick={handleClick}
      >
        <div ref={panelRef} className="project-dialog__panel">
          <header className="project-dialog__header">
            <span aria-hidden className="project-dialog__handle" />
            <div className="min-w-0">
              <span className="inline-block rounded-full bg-gradient-to-r from-cyan/20 to-violet/20 px-3 py-1 text-xs font-semibold text-cyan ring-1 ring-cyan/30">
                {eyebrow}
              </span>
              <h2 id={`${id}-title`} className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                {title}
              </h2>
              {subtitle ? (
                <p className="mt-1 font-display text-base font-medium text-ink/70 sm:text-lg">{subtitle}</p>
              ) : null}
            </div>
            <button type="button" data-dialog-close aria-label="Close project details" className="icon-btn shrink-0">
              <X className="h-5 w-5" aria-hidden />
            </button>
          </header>
          <div className="project-dialog__body">{children}</div>
        </div>
      </dialog>
    </>
  );
}
