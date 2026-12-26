"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

/** Types and deletes each phrase in turn. Screen readers get the full list instead. */
export function Typewriter({ words, className }: { words: string[]; className?: string }) {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(words[0] ?? "");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduceMotion || words.length < 2) return;
    const word = words[index];
    const finishedTyping = !deleting && text === word;
    const finishedDeleting = deleting && text === "";
    const delay = finishedTyping ? 1900 : finishedDeleting ? 350 : deleting ? 32 : 68;

    const timer = window.setTimeout(() => {
      if (finishedTyping) {
        setDeleting(true);
      } else if (finishedDeleting) {
        setDeleting(false);
        setIndex((index + 1) % words.length);
      } else {
        setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [text, deleting, index, words, reduceMotion]);

  return (
    <span className={cn("relative", className)}>
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden>
        {text}
        <span className="ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[0.15em] animate-blink bg-cyan" />
      </span>
    </span>
  );
}
