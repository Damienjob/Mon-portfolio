import { useRef, type MouseEvent } from "react";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";
import {  ArrowRight, Mail, MapPin, Sparkles } from "lucide-react";
import Magnetic from "./ui/Magnetic";
import { GithubIcon } from "./icons";
import { CONTACT_INFO, HERO_KEYWORDS } from "../data/site";

const FLOATING_TECH = [
  { name: "React", slug: "react", color: "61DAFB", className: "left-0 top-16 sm:-left-4", anim: "animate-float" },
  { name: "Flutter", slug: "flutter", color: "02569A", className: "right-0 top-6 sm:-right-3", anim: "animate-float-delayed" },
  { name: "Laravel", slug: "laravel", color: "FF2D20", className: "bottom-24 -left-3 sm:-left-8", anim: "animate-float-slow" },
  { name: "MySQL", slug: "mysql", color: "4479A1", className: "bottom-8 right-2 sm:-right-5", anim: "animate-float" },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 34 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  // Parallaxe souris
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 60, damping: 18 });
  const py = useSpring(my, { stiffness: 60, damping: 18 });
  const portraitX = useTransform(px, (v) => v * 18);
  const portraitY = useTransform(py, (v) => v * 14);

  const onMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (reduced || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    mx.set(((e.clientX - rect.left) / rect.width - 0.5) * 2);
    my.set(((e.clientY - rect.top) / rect.height - 0.5) * 2);
  };

  return (
    <section
      id="accueil"
      ref={sectionRef}
      onMouseMove={onMouseMove}
      className="relative flex min-h-screen flex-col overflow-hidden pb-16 pt-32 sm:pt-36 lg:pt-40"
      aria-label="Accueil"
    >
      {/* Fond : grille + particules + halos */}
      <div className="grid-bg absolute inset-0" aria-hidden="true" />
      <div className="absolute -left-40 top-24 h-[420px] w-[420px] rounded-full bg-electric/[0.08] blur-[140px]" aria-hidden="true" />
      <div className="absolute -right-32 bottom-0 h-[360px] w-[360px] rounded-full bg-cyan-glow/[0.05] blur-[140px]" aria-hidden="true" />

      <div className="relative mx-auto grid w-full max-w-7xl flex-1 items-center gap-16 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
        {/* ---------- Texte ---------- */}
        <motion.div variants={container} initial="hidden" animate="show" className="max-w-2xl">
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-cyan-glow/15 bg-cyan-glow/[0.035] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-glow">
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-glow/70" />
              Disponible pour de nouveaux projets
            </span>
          </motion.div>

          <motion.p variants={item} className="mt-7 font-presentation text-sm font-medium uppercase tracking-[0.4em] text-muted sm:text-base">
            Hello, je suis
          </motion.p>

          <motion.h1 variants={item} className="mt-3 font-display text-[2.9rem] font-bold leading-[0.98] tracking-tight text-bone sm:text-6xl lg:text-[4.6rem] xl:text-[5.2rem]">
            Damien
            <br />
            <span className="text-gradient">Babatoundé</span>
            <br />
            JOB<span className="text-cyan-glow">.</span>
          </motion.h1>

          <motion.p variants={item} className="mt-6 font-display text-xl font-medium text-bone/90 sm:text-2xl">
            Développeur Web &amp; Mobile
          </motion.p>

          <motion.blockquote variants={item} className="mt-5 max-w-xl border-l-2 border-electric pl-5 font-presentation text-base leading-relaxed text-muted shadow-[inset_2px_0_0_rgba(251,191,36,0.6)] sm:text-lg">
            « Des idées utiles, transformées en produits numériques. »
          </motion.blockquote>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-4">
            <Magnetic>
              <a
                href="#realisations"
                className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-electric to-cyan-glow px-7 py-4 text-sm font-semibold text-white shadow-[0_12px_40px_rgba(249,115,22,0.45)] transition-shadow hover:shadow-[0_12px_48px_rgba(251,191,36,0.6)]"
              >
                Découvrir mes réalisations
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-7 py-4 text-sm font-semibold text-bone backdrop-blur-md transition-colors hover:border-cyan-glow/50 hover:bg-white/[0.08]"
              >
                <Sparkles className="h-4 w-4 text-cyan-glow" />
                Collaborons ensemble
              </a>
            </Magnetic>
          </motion.div>

          <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-muted">
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-electric-soft" /> Cotonou, Bénin
            </span>
            <a href={`mailto:${CONTACT_INFO.email}`} className="inline-flex items-center gap-2 transition-colors hover:text-bone">
              <Mail className="h-4 w-4 text-electric-soft" /> {CONTACT_INFO.email}
            </a>
            <a href={CONTACT_INFO.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-bone">
              <GithubIcon className="h-4 w-4 text-electric-soft" /> GitHub
            </a>
          </motion.div>
        </motion.div>

        {/* ---------- Visuel ---------- */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[420px] lg:max-w-[460px]"
        >
          {/* Monogramme 3D animé */}
          <motion.div
            style={{ x: reduced ? 0 : portraitX, y: reduced ? 0 : portraitY }}
            className="relative flex aspect-[4/5] items-center justify-center"
          >
            <div className="absolute inset-5 rounded-full bg-gradient-to-br from-electric/35 via-cyan-glow/15 to-transparent blur-3xl" aria-hidden="true" />
            <div className="ring-conic relative grid aspect-square w-[88%] place-items-center rounded-[2.5rem] p-[1.5px] shadow-[0_35px_100px_rgba(0,0,0,0.62),0_0_55px_rgba(201,107,44,0.12)] [perspective:1400px]">
              <motion.div
                className="relative grid h-full w-full place-items-center overflow-hidden rounded-[2.4rem] border border-[#f4c786]/20 bg-[radial-gradient(ellipse_at_50%_38%,rgba(230,168,92,0.18),transparent_38%),radial-gradient(ellipse_at_50%_100%,rgba(170,88,40,0.15),transparent_42%),linear-gradient(145deg,#28221d_0%,#111214_48%,#211b16_100%)]"
                animate={reduced ? undefined : { rotateY: [0, 4, 0, -4, 0], rotateX: [0, -2, 0, 2, 0], y: [0, -5, 0] }}
                transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
                style={{ transformStyle: "preserve-3d" }}
              >
                <div className="absolute inset-0 opacity-[0.14] [background-image:linear-gradient(rgba(230,168,92,.14)_1px,transparent_1px),linear-gradient(90deg,rgba(230,168,92,.14)_1px,transparent_1px)] [background-size:38px_38px]" aria-hidden="true" />
                <div className="absolute inset-[13px] rounded-[1.9rem] border border-white/[0.055]" aria-hidden="true" />
                <div className="absolute left-1/2 top-[42%] h-[72%] w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#e5ad68]/[0.12]" aria-hidden="true" />
                <div className="absolute left-1/2 top-[42%] h-[56%] w-[56%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#e5ad68]/[0.16]" aria-hidden="true" />
                <div className="absolute left-1/2 top-[42%] h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d98942]/[0.14] blur-[75px]" aria-hidden="true" />
                <motion.div
                  className="absolute -left-1/2 top-0 h-full w-1/3 rotate-[24deg] bg-gradient-to-r from-transparent via-[#fff0d2]/[0.09] to-transparent blur-xl"
                  animate={reduced ? undefined : { x: [0, 560] }}
                  transition={{ duration: 8, repeat: Infinity, repeatDelay: 3, ease: "easeInOut" }}
                  aria-hidden="true"
                />
                <span className="absolute left-7 top-7 flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.3em] text-[#e6b578]/65">
                  <span className="h-1 w-1 rounded-full bg-[#e6a45a]" /> Signature · 01
                </span>
                <motion.span
                  className="relative z-10 mt-[-2%] flex items-center gap-[0.045em] whitespace-nowrap px-[0.12em] bg-gradient-to-b from-[#fff0d2] via-[#edb36c] to-[#a95126] bg-clip-text font-display text-[clamp(5rem,11vw,8.2rem)] font-black leading-[1.12] tracking-[-0.045em] text-transparent [filter:drop-shadow(0_1px_0_#ffe1ae)_drop-shadow(0_3px_0_#a95b2e)_drop-shadow(0_6px_0_#61351f)_drop-shadow(0_17px_22px_rgba(0,0,0,.65))]"
                  style={{ transform: "translateZ(58px)" }}
                  animate={reduced ? undefined : { scale: [1, 1.018, 1], y: [0, -2, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                >
                  <span>J</span><span>D</span>
                </motion.span>
                <div className="absolute bottom-[9%] flex w-[82%] flex-col items-center text-center" style={{ transform: "translateZ(30px)" }}>
                  <span className="mb-3 h-px w-16 bg-gradient-to-r from-transparent via-[#edb36c]/80 to-transparent" aria-hidden="true" />
                  <p className="font-display text-sm font-semibold tracking-[0.12em] text-bone">Damien Babatoundé JOB</p>
                  <p className="mt-2 text-[9px] font-semibold uppercase tracking-[0.32em] text-[#e6b578]/75">Web · Mobile · Création</p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Chips technologies flottantes */}
          <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
            {FLOATING_TECH.map((tech) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 + FLOATING_TECH.indexOf(tech) * 0.12, duration: 0.6, ease: "backOut" }}
                className={`absolute ${tech.className}`}
              >
                <div className={`${tech.anim} flex items-center gap-2 rounded-full border border-white/10 bg-navy/80 px-3.5 py-2 shadow-[0_12px_32px_rgba(0,0,0,0.45)] backdrop-blur-xl`}>
                  <img
                    src={`https://cdn.simpleicons.org/${tech.slug}/${tech.color}`}
                    alt=""
                    className="h-4 w-4"
                    loading="lazy"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = "none";
                    }}
                  />
                  <span className="text-xs font-semibold text-bone">{tech.name}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      

      {/* Bandeau technologies */}
      <div className="relative mt-10 border-y border-white/[0.06] bg-white/[0.015] py-4">
        <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <div className="marquee-track flex w-max animate-marquee items-center gap-10 pr-10">
            {[...HERO_KEYWORDS, ...HERO_KEYWORDS].map((kw, i) => (
              <span key={`${kw}-${i}`} className="flex items-center gap-10 font-display text-sm font-medium uppercase tracking-[0.25em] text-muted/80">
                {kw}
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-glow/70" aria-hidden="true" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
