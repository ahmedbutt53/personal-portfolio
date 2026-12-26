import { Fragment } from "react";

/** Renders `**text**` as highlighted text, the way keywords are bold on the CV. */
export function Rich({ text, strongClassName = "font-semibold text-ink" }: { text: string; strongClassName?: string }) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className={strongClassName}>
            {part}
          </strong>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}
