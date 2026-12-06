import { Fragment } from "react";

/**
 * Reveals text word by word, each word sliding up from behind a mask.
 * Pure CSS (.word-up in globals.css): it runs from the first paint, so the
 * headline never waits for JavaScript to load before it can appear.
 */
export function WordReveal({
  text,
  className,
  delay = 0,
  stagger = 0.06,
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
}) {
  const words = text.split(" ");
  return (
    <span className={className} aria-label={text} role="text">
      {words.map((word, i) => (
        <Fragment key={i}>
          {/* The space sits between the masks: a trailing space inside an
              inline-block is dropped, which glued the words together. */}
          {i > 0 && " "}
          <span
            aria-hidden="true"
            className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom"
          >
            <span
              className="word-up inline-block"
              style={{ animationDelay: `${delay + i * stagger}s` }}
            >
              {word}
            </span>
          </span>
        </Fragment>
      ))}
    </span>
  );
}
