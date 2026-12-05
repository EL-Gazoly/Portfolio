import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Serif-italic accent for a word inside a heading. */
export function Accent({ children }: { children: ReactNode }) {
  return (
    <em className="font-serif text-[1.08em] font-normal italic tracking-normal text-emerald-300">
      {children}
    </em>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  children,
  className,
  id,
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <div className={cn("mb-12 md:mb-16 max-w-3xl", className)}>
      <p className="eyebrow mb-4">{eyebrow}</p>
      <h2
        id={id}
        className="font-heading text-[clamp(2.1rem,5vw,3.75rem)] font-bold leading-[1.05] tracking-[-0.035em] text-foreground text-balance"
      >
        {title}
      </h2>
      {children && (
        <p className="mt-5 text-base md:text-lg text-muted-foreground leading-relaxed text-pretty">
          {children}
        </p>
      )}
    </div>
  );
}
