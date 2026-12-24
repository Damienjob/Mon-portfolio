import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { Award, Code2, Smartphone, Server, Wrench, Palette, Image } from "lucide-react";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";
import { assetUrl } from "../utils/assetUrl";

function AnimatedNumber({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      setDisplay(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 0.8,
      ease: "easeOut",
      onUpdate: (current) => setDisplay(Math.round(current)),
    });
    return () => controls.stop();
  }, [inView, value, reduced]);

  return <span ref={ref}>{display}{suffix}</span>;
}

const SERVICES = [
  {
    icon: Code2,
    title: "Sites & applications web",
    text: "Interfaces modernes, adaptées au mobile et aux besoins métier.",
  },
  {
    icon: Smartphone,
    title: "Applications mobiles",
    text: "Applications Android et iOS avec Flutter.",
  },
  {
    icon: Server,
    title: "API & back-end",
    text: "Services, bases de données et intégration de paiements.",
  },
  {
    icon: Wrench,
    title: "Évolution & maintenance",
    text: "Corrections, améliorations et accompagnement technique.",
  },
  {
    icon: Palette,
    title: "Création de logos",
    text: "Identité visuelle simple et adaptée à votre activité.",
  },
  {
    icon: Image,
    title: "Affiches & visuels",
    text: "Supports graphiques pour vos événements et communications.",
  },
];

const STATS = [
  { value: 10, suffix: "+", label: "Projets réalisés" },
  { value: 8, suffix: "", label: "Expériences professionnelles" },
  { value: 4, suffix: "+", label: "Années d'activité" },
  { value: 23, suffix: "+", label: "Technologies maîtrisées" },
];

export default function About() {
  return (
    <section id="a-propos" className="relative overflow-hidden py-12 sm:py-14" aria-labelledby="about-title">
      <div className="absolute right-0 top-1/3 h-[380px] w-[380px] rounded-full bg-electric/10 blur-[130px]" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          {/* Composition photo */}
          <Reveal className="relative mx-auto w-full max-w-[440px] lg:max-w-none">
            <div className="ring-conic rounded-[2rem] p-[1.5px]">
              <div className="relative overflow-hidden rounded-[1.9rem] bg-navy">
                <img
                  src={assetUrl("/images/portrait-about.jpg")}
                  alt="Damien Babatoundé JOB en train de développer sur son poste de travail"
                  className="aspect-[4/5] w-full object-cover"
                  loading="lazy"
                  width={880}
                  height={1100}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void/60 via-transparent to-transparent" aria-hidden="true" />
              </div>

            </div>
            {/* Badge flottant */}
            <div className="absolute -bottom-5 -right-3 flex items-center gap-3 rounded-2xl border border-white/10 bg-navy/85 px-5 py-4 shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-xl sm:-right-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-electric to-cyan-glow text-white">
                <Award className="h-5 w-5" />
              </span>
              <span>
                <span className="block font-display text-sm font-semibold text-bone">Développeur passionné</span>
                <span className="block text-xs text-muted">Cotonou, Bénin</span>
              </span>
            </div>
            <div className="animate-float absolute -left-3 top-8 hidden rounded-full border border-white/10 bg-navy/80 px-4 py-2 font-display text-xs font-semibold text-bone backdrop-blur-xl sm:block">
              <span className="mr-2 text-cyan-glow">{"</>"}</span>Code avec passion
            </div>
          </Reveal>

          {/* Texte */}
          <div>
            <SectionHeading
              index="01"
              eyebrow="À propos"
              headingId="about-title"
              title={
                <>
                  Ce que je peux <span className="text-gradient">réaliser.</span>
                </>
              }
            />
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                Développeur web et mobile à Cotonou, je conçois des outils numériques adaptés à votre activité, de l’interface à la mise en production.
              </p>
            </Reveal>

            <ul className="mt-7 grid auto-rows-fr gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {SERVICES.map((h, i) => (
                <Reveal key={h.title} delay={0.1 + i * 0.07}>
                  <li className="group flex h-full items-start gap-3.5 rounded-2xl border border-white/[0.08] bg-gradient-to-br from-white/[0.035] to-white/[0.012] p-4 transition-colors hover:border-electric/35 hover:from-white/[0.05]">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-electric/20 bg-electric/[0.06] text-electric-soft">
                      <h.icon className="h-5 w-5" />
                    </span>
                    <span className="relative z-10 flex min-h-11 flex-1 flex-col">
                      <span className="block text-sm font-semibold leading-snug text-bone">{h.title}</span>
                      <span className="mt-1.5 block text-xs leading-relaxed text-muted">{h.text}</span>
                    </span>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>

        <Reveal className="mt-8">
          <dl className="grid grid-cols-2 overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.025] sm:grid-cols-4">
            {STATS.map((stat) => (
              <div key={stat.label} className="px-3 py-4 text-center sm:px-5">
                <dd className="font-display text-2xl font-bold text-bone sm:text-3xl">
                  <AnimatedNumber value={stat.value} suffix={stat.suffix} />
                </dd>
                <dt className="mt-1 text-[11px] leading-snug text-muted sm:text-xs">{stat.label}</dt>
              </div>
            ))}
          </dl>
        </Reveal>

      </div>
    </section>
  );
}
