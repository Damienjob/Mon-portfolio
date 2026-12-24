import { CalendarDays, MapPin } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import { EDUCATION } from "../data/site";

export default function Education() {
  return (
    <section id="formation" className="relative overflow-hidden py-12 sm:py-14" aria-labelledby="education-title">
      <div className="absolute -left-32 bottom-0 h-[360px] w-[360px] rounded-full bg-electric/10 blur-[130px]" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          index="05"
          eyebrow="Formation"
          headingId="education-title"
          title={
            <>
              Formation <span className="text-gradient">académique.</span>
            </>
          }
          align="center"
        />

        <div className="mt-7 grid gap-4 lg:grid-cols-3">
          {EDUCATION.map((edu, i) => (
            <Reveal key={edu.degree} delay={i * 0.1}>
              <article
                className={`glow-card group relative h-full overflow-hidden rounded-3xl border p-7 transition-all duration-300 hover:-translate-y-2 ${
                  i === 0
                    ? "border-electric/40 bg-gradient-to-b from-electric/[0.12] to-white/[0.02] shadow-[0_24px_60px_rgba(249,115,22,0.18)]"
                    : "border-white/[0.07] bg-white/[0.025] hover:border-electric/40"
                }`}
              >
                <div
                  className="absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-20 blur-3xl transition-opacity duration-500 group-hover:opacity-40"
                  style={{ background: edu.accent }}
                  aria-hidden="true"
                />
                <div className="relative z-10">
                  <div className="flex items-start justify-between">
                    <span
                      className="grid h-14 w-14 place-items-center rounded-2xl border text-white shadow-lg"
                      style={{ background: `linear-gradient(135deg, ${edu.accent}, #36D9FF)`, borderColor: "rgba(255,255,255,0.15)" }}
                    >
                      <edu.icon className="h-6 w-6" />
                    </span>
                    {i === 0 && (
                      <span className="rounded-full bg-gradient-to-r from-electric to-cyan-glow px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                        Diplôme
                      </span>
                    )}
                  </div>
                  <p className="mt-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-cyan-glow">
                    <CalendarDays className="h-3.5 w-3.5" /> {edu.period}
                  </p>
                  <h3 className="mt-2.5 font-display text-lg font-semibold leading-snug text-bone sm:text-xl">{edu.degree}</h3>
                  <p className="mt-2 flex items-center gap-2 text-sm font-medium text-electric-soft">
                    {edu.school}
                    <span className="inline-flex items-center gap-1 text-xs font-normal text-muted">
                      <MapPin className="h-3.5 w-3.5" /> {edu.location}
                    </span>
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
