import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Briefcase, MapPin } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import { EXPERIENCES } from "../data/site";

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 72%", "end 55%"],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.5 });

  return (
    <section id="experiences" className="relative overflow-hidden py-12 sm:py-14" aria-labelledby="experience-title">
      <div className="absolute -right-32 top-1/3 h-[420px] w-[420px] rounded-full bg-cyan-glow/[0.07] blur-[140px]" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          index="04"
          eyebrow="Parcours professionnel"
          headingId="experience-title"
          title={
            <>
              Un parcours riche <span className="text-gradient">en expériences.</span>
            </>
          }
          description="En entreprise comme en freelance, j’ai accompagné des clients locaux et internationaux dans la réalisation de leurs projets web et mobiles."
          align="center"
        />

        <div ref={containerRef} className="relative mt-8 lg:mt-10">
          {/* Ligne de fond + ligne animée */}
          <div className="absolute bottom-2 left-[7px] top-2 w-px bg-white/[0.08] lg:left-1/2" aria-hidden="true" />
          <motion.div
            className="absolute bottom-2 left-[7px] top-2 w-px origin-top bg-gradient-to-b from-electric via-cyan-glow to-electric shadow-[0_0_12px_rgba(251,191,36,0.6)] lg:left-1/2"
            style={{ scaleY: lineScale }}
            aria-hidden="true"
          />

          <div className="space-y-7 lg:space-y-9">
            {EXPERIENCES.map((exp, i) => {
              const isLeft = i % 2 === 0;
              return (
                <div key={`${exp.company}-${exp.period}`} className="relative lg:grid lg:grid-cols-2 lg:gap-14">
                  {/* Point sur la timeline */}
                  <span
                    className={`absolute left-0 top-7 z-10 grid h-[15px] w-[15px] place-items-center lg:left-1/2 lg:-translate-x-1/2 ${
                      exp.current ? "animate-pulse-ring" : ""
                    }`}
                    aria-hidden="true"
                  >
                    <span className={`h-[15px] w-[15px] rounded-full border-2 ${exp.current ? "border-cyan-glow bg-cyan-glow shadow-[0_0_16px_rgba(251,191,36,0.9)]" : "border-electric bg-navy shadow-[0_0_10px_rgba(249,115,22,0.6)]"}`} />
                  </span>

                  <Reveal
                    delay={0.05}
                    className={`pl-10 lg:pl-0 ${isLeft ? "lg:pr-4 lg:text-right" : "lg:col-start-2 lg:pl-4"}`}
                  >
                    <article className="glow-card group rounded-3xl border border-white/[0.07] bg-white/[0.025] p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-electric/40 sm:p-7">
                      <div className="relative z-10">
                        <div className={`flex flex-wrap items-center gap-2.5 ${isLeft ? "lg:justify-end" : ""}`}>
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-electric/30 bg-electric/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-electric-soft">
                            <Briefcase className="h-3 w-3" /> {exp.period}
                          </span>
                          {exp.current && (
                            <span className="rounded-full bg-gradient-to-r from-electric to-cyan-glow px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                              Actuel
                            </span>
                          )}
                        </div>
                        <h3 className="mt-4 font-display text-xl font-semibold leading-snug text-bone sm:text-2xl">{exp.role}</h3>
                        <p className="mt-1.5 flex items-center gap-2 text-sm font-medium text-cyan-glow">
                          {exp.company}
                          <span className="inline-flex items-center gap-1 text-xs font-normal text-muted">
                            <MapPin className="h-3.5 w-3.5" /> {exp.location}
                          </span>
                        </p>
                        <ul className="mt-4 space-y-2.5">
                          {exp.description.map((line) => (
                            <li key={line.slice(0, 36)} className="flex gap-2.5 text-sm leading-relaxed text-muted">
                              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan-glow" aria-hidden="true" />
                              {line}
                            </li>
                          ))}
                        </ul>
                        <ul className={`mt-5 flex flex-wrap gap-2 ${isLeft ? "lg:justify-end" : ""}`} aria-label="Domaines">
                          {exp.tags.map((tag) => (
                            <li key={tag} className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 text-[11px] font-medium text-bone/75">
                              {tag}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </article>
                  </Reveal>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
