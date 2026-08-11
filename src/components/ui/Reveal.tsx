import type { ReactNode } from "react";
import { useReveal } from "@/hooks/useReveal";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Stagger this group slightly behind others revealing in the same viewport (ms). */
  delayMs?: number;
}

/**
 * Wraps a section's content (not the section itself, so full-bleed
 * background colors stay put) and fades/rises it in once when it enters
 * the viewport. Used at section granularity, not per-card/per-line — see
 * docs on why in the UX polish notes.
 */
export function Reveal({ children, className = "", delayMs }: RevealProps) {
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`transition-all duration-380 ease-standard motion-reduce:transition-none ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      } ${className}`}
    >
      {children}
    </div>
  );
}
