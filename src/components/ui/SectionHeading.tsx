import type { ReactNode } from "react";
import Reveal from "./Reveal";

interface Props {
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  className?: string;
  headingId?: string;
}

export default function SectionHeading({ index, eyebrow, title, description, align = "left", className = "", headingId }: Props) {
  const centered = align === "center";
  return (
    <div className={`${centered ? "text-center mx-auto" : ""} max-w-3xl ${className}`}>
      <Reveal>
        <p className={`flex items-center gap-3 font-presentation text-xs font-semibold uppercase tracking-[0.35em] text-cyan-glow ${centered ? "justify-center" : ""}`}>
          <span className="inline-block h-px w-10 bg-gradient-to-r from-electric to-cyan-glow" aria-hidden="true" />
          {index} — {eyebrow}
          {centered && <span className="inline-block h-px w-10 bg-gradient-to-l from-electric to-cyan-glow" aria-hidden="true" />}
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 id={headingId} className="mt-5 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-bone sm:text-5xl lg:text-[3.4rem]">
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.16}>
          <p className={`mt-4 text-sm leading-relaxed text-muted sm:text-base ${centered ? "mx-auto max-w-xl" : "max-w-xl"}`}>{description}</p>
        </Reveal>
      )}
    </div>
  );
}
