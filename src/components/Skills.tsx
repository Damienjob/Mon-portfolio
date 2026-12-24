import { useState, type MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Braces } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import { SKILL_CATEGORIES, type SkillItem } from "../data/site";

function SkillCard({ skill, index }: { skill: SkillItem; index: number }) {
  const [imgError, setImgError] = useState(false);
  const Fallback = skill.fallback ?? Braces;

  const onMove = (e: MouseEvent<HTMLLIElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.22 } }}
      transition={{ duration: 0.5, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={onMove}
      className="glow-card group relative rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-electric/50 hover:shadow-[0_20px_50px_rgba(249,115,22,0.22)]"
    >
      <div className="relative z-10">
        <span className="grid h-12 w-12 place-items-center rounded-xl border border-white/10 bg-navy shadow-inner">
          {skill.icon && !imgError ? (
            <img
              src={`https://cdn.simpleicons.org/${skill.icon}/${skill.color ?? "F5F7FA"}`}
              alt={`Logo ${skill.name}`}
              className="h-6 w-6"
              loading="lazy"
              onError={() => setImgError(true)}
            />
          ) : (
            <Fallback className="h-6 w-6 text-cyan-glow" />
          )}
        </span>
        <h3 className="mt-4 font-display text-base font-semibold text-bone">{skill.name}</h3>
        <span className="mt-4 block h-px w-8 bg-gradient-to-r from-electric to-cyan-glow transition-all duration-300 group-hover:w-14" aria-hidden="true" />
      </div>
    </motion.li>
  );
}

export default function Skills() {
  const [activeId, setActiveId] = useState(SKILL_CATEGORIES[0].id);
  const active = SKILL_CATEGORIES.find((c) => c.id === activeId) ?? SKILL_CATEGORIES[0];

  return (
    <section id="competences" className="relative overflow-hidden py-12 sm:py-14" aria-labelledby="skills-title">
      <div className="absolute -left-32 top-1/4 h-[420px] w-[420px] rounded-full bg-electric/10 blur-[140px]" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          index="02"
          eyebrow="Compétences techniques"
          headingId="skills-title"
          title={
            <>
              Un arsenal <span className="text-gradient">technique</span> <br className="hidden sm:block" /> au service du produit.
            </>
          }
          description="Aucun pourcentage artificiel : voici les technologies que j'utilise réellement, jour après jour, pour concevoir des applications web, mobiles et des plateformes sur mesure."
          align="center"
        />

        {/* Onglets de catégories */}
        <Reveal delay={0.15} className="mt-8">
          <div className="flex flex-wrap justify-center gap-2" role="tablist" aria-label="Catégories de compétences">
            {SKILL_CATEGORIES.map((cat) => {
              const isActive = cat.id === activeId;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(cat.id)}
                  className={`relative inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-300 ${
                    isActive ? "text-white" : "text-muted hover:text-bone"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="skill-tab"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-electric to-cyan-glow shadow-[0_8px_28px_rgba(249,115,22,0.4)]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <cat.icon className="relative z-10 h-4 w-4" />
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Cartes */}
        <motion.ul layout className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" aria-label={`Compétences ${active.label}`}>
          <AnimatePresence mode="popLayout">
            {active.items.map((skill, i) => (
              <SkillCard key={`${active.id}-${skill.name}`} skill={skill} index={i} />
            ))}
          </AnimatePresence>
        </motion.ul>

        <Reveal delay={0.1} className="mt-10">
          <p className="text-center text-sm text-muted-2">
            {active.items.length} technologie{active.items.length > 1 ? "s" : ""} dans la catégorie{" "}
            <span className="font-semibold text-bone">{active.label}</span> — constamment mises à jour par la pratique.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
