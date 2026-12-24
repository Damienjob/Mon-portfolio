import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CalendarDays, Building2, ExternalLink, MessageSquare, Mic, MonitorSmartphone, PhoneOff, PlayCircle, Smartphone, Video, X } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import { PlayStoreIcon } from "./icons";
import { PROJECTS, PROJECT_FILTERS, type Project } from "../data/site";
import { assetUrl } from "../utils/assetUrl";

/* ---------------- Cadres d'appareils ---------------- */

export function BrowserFrame({ project, className = "" }: { project: Project; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-xl border border-white/10 bg-navy shadow-[0_24px_60px_rgba(0,0,0,0.5)] ${className}`}>
      <div className="flex items-center gap-3 border-b border-white/[0.07] bg-white/[0.03] px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <i className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <i className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <i className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </span>
        <span className="w-10" aria-hidden="true" />
      </div>
      {project.image ? (
        <img src={assetUrl(project.image)} alt={`${project.title} — aperçu de l'interface`} className="aspect-[16/10] w-full object-cover" loading="eager" decoding="async" width={960} height={600} />
      ) : (
        <div className="aspect-[16/10]">{project.mockKind === "video" ? <VideoMock /> : <WebsiteMock />}</div>
      )}
    </div>
  );
}

export function PhoneFrame({ project, className = "" }: { project: Project; className?: string }) {
  return (
    <div className={`mx-auto w-full max-w-[230px] overflow-hidden rounded-[2.4rem] border-[6px] border-[#1d2738] bg-navy shadow-[0_30px_70px_rgba(0,0,0,0.6),0_0_40px_rgba(249,115,22,0.18)] ${className}`}>
      <div className="relative">
        <span className="absolute left-1/2 top-1.5 z-10 h-[18px] w-[72px] -translate-x-1/2 rounded-full bg-[#0a0f18]" aria-hidden="true" />
        {project.image ? (
          <img src={assetUrl(project.image)} alt={`${project.title} — aperçu de l'application mobile`} className="aspect-[9/16] w-full object-cover" loading="eager" decoding="async" width={460} height={816} />
        ) : (
          <div className="aspect-[9/16] bg-navy" />
        )}
      </div>
    </div>
  );
}

/* ---------------- Mocks CSS (interfaces conceptuelles) ---------------- */

function VideoMock() {
  const tiles = ["DJ", "MK", "AS", "FN", "+8"];
  return (
    <div className="flex h-full flex-col bg-[#0a0f1a] p-3">
      <div className="flex items-center justify-between text-[11px] text-muted">
        <span className="font-semibold text-bone">Réunion en direct</span>
        <span className="rounded-full bg-red-500/15 px-2 py-0.5 text-red-400">● 12 participants</span>
      </div>
      <div className="mt-3 grid flex-1 grid-cols-2 gap-2">
        {tiles.map((initials) => (
          <div
            key={initials}
            className={`relative grid place-items-center overflow-hidden rounded-lg bg-gradient-to-br from-navy-2 to-navy ring-1 ring-white/10 ${
              initials === "DJ" ? "col-span-2" : ""
            }`}
          >
            <span className="font-display text-sm font-bold text-cyan-glow">{initials}</span>
            <span className="absolute bottom-1.5 left-1.5 rounded bg-black/50 px-1.5 py-0.5 text-[9px] text-bone/80">Participant</span>
            {initials === "DJ" && <span className="absolute right-1.5 top-1.5 rounded bg-cyan-glow/20 px-1.5 py-0.5 text-[9px] text-cyan-glow">Vous</span>}
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-center gap-3">
        <span className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-bone"><Mic className="h-3.5 w-3.5" /></span>
        <span className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-bone"><Video className="h-3.5 w-3.5" /></span>
        <span className="grid h-8 w-8 place-items-center rounded-full bg-red-500 text-white"><PhoneOff className="h-3.5 w-3.5" /></span>
        <span className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-bone"><MessageSquare className="h-3.5 w-3.5" /></span>
      </div>
    </div>
  );
}

function WebsiteMock() {
  return (
    <div className="flex h-full flex-col bg-navy">
      <div className="flex items-center justify-between px-4 py-2.5 text-[11px]">
        <span className="font-display font-bold text-bone">Agir pour les Réfugiés</span>
        <span className="hidden gap-3 text-muted sm:flex">
          <span>Accueil</span><span>Actions</span><span>Actualités</span><span>Contact</span>
        </span>
        <span className="rounded-full bg-gradient-to-r from-electric to-cyan-glow px-2.5 py-1 font-semibold text-white">Aider</span>
      </div>
      <div className="relative mx-3 mt-1 flex flex-1 flex-col justify-end overflow-hidden rounded-lg bg-gradient-to-br from-electric/60 via-navy-2 to-cyan-glow/40 p-4">
        <p className="font-display text-base font-bold leading-snug text-white sm:text-lg">Ensemble, agissons pour les réfugiés</p>
        <p className="mt-1 text-[11px] text-white/80">Soutien, sensibilisation et accompagnement des communautés.</p>
        <span className="mt-3 w-fit rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-navy">Découvrir nos actions</span>
      </div>
      <div className="grid grid-cols-3 gap-2 p-3">
        {["Actions", "Actualités", "Événements"].map((label) => (
          <div key={label} className="rounded-lg bg-white/[0.04] p-2.5 ring-1 ring-white/[0.07]">
            <span className="block h-1.5 w-8 rounded-full bg-cyan-glow/70" aria-hidden="true" />
            <span className="mt-2 block text-[11px] font-semibold text-bone">{label}</span>
            <span className="mt-1 block h-1.5 w-12 rounded-full bg-white/15" aria-hidden="true" />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Carte projet ---------------- */

function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: (p: Project) => void }) {
  const isMobile = project.device === "mobile";
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.25 } }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.02] transition-colors duration-300 hover:border-electric/40"
    >
      <button
        onClick={() => onOpen(project)}
        className="relative block overflow-hidden bg-gradient-to-br from-navy via-navy-2 to-void text-left"
        aria-label={`Découvrir le projet ${project.title}`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(249,115,22,0.18),transparent_60%)] opacity-60 transition-opacity duration-500 group-hover:opacity-100" aria-hidden="true" />
        <div className="relative flex items-center justify-center px-6 py-8 transition-transform duration-500 group-hover:scale-[1.03]">
          {isMobile ? (
            <PhoneFrame project={project} />
          ) : (
            <BrowserFrame project={project} className="w-full max-w-[420px]" />
          )}
        </div>
        <span className="absolute right-4 top-4 grid h-10 w-10 translate-y-1 place-items-center rounded-full bg-gradient-to-br from-electric to-cyan-glow text-white opacity-0 shadow-[0_10px_30px_rgba(249,115,22,0.5)] transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight className="h-4.5 w-4.5" />
        </span>
        <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-void/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-cyan-glow backdrop-blur-md">
          {project.category}
        </span>
        <span className="absolute bottom-4 left-4 grid h-8 min-w-8 place-items-center rounded-full border border-white/15 bg-void/75 px-2 font-display text-xs font-semibold text-bone backdrop-blur-md" aria-label={`Réalisation numéro ${index + 1}`}>
          {String(index + 1).padStart(2, "0")}
        </span>
      </button>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-2 text-xs font-medium text-muted">
          {isMobile ? <Smartphone className="h-3.5 w-3.5" /> : <MonitorSmartphone className="h-3.5 w-3.5" />}
          {project.client} · {project.year}
        </div>
        <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-bone">{project.title}</h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{project.description}</p>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies utilisées">
          {project.tech.slice(0, 4).map((tech) => (
            <li key={tech} className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 text-[11px] font-medium text-bone/80">
              {tech}
            </li>
          ))}
        </ul>
        <button
          onClick={() => onOpen(project)}
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-electric-soft transition-colors hover:text-cyan-glow"
        >
          Découvrir le projet
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </motion.article>
  );
}

/* ---------------- Fenêtre de détails ---------------- */

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const closeRef = useCallback((e: KeyboardEvent) => {
    if (e.key === "Escape") onClose();
  }, [onClose]);

  useEffect(() => {
    document.addEventListener("keydown", closeRef);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", closeRef);
      document.body.style.overflow = "";
    };
  }, [closeRef]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Détails du projet ${project.title}`}
    >
      <button aria-label="Fermer" onClick={onClose} className="absolute inset-0 bg-void/80 backdrop-blur-md" />
      <motion.div
        initial={{ opacity: 0, y: 60, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 40, scale: 0.97 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-t-3xl border border-white/10 bg-navy shadow-2xl sm:rounded-3xl"
      >
        <button
          onClick={onClose}
          aria-label="Fermer la fenêtre"
          autoFocus
          className="absolute right-4 top-4 z-20 grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-void/70 text-bone backdrop-blur-md transition-colors hover:bg-electric"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid gap-0 md:grid-cols-2">
          <div className="relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-navy-2 via-navy to-void p-8">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(249,115,22,0.2),transparent_65%)]" aria-hidden="true" />
            <div className="relative w-full">
              {project.device === "mobile" ? (
                <PhoneFrame project={project} className="max-w-[260px]" />
              ) : (
                <BrowserFrame project={project} />
              )}
            </div>
          </div>

          <div className="p-6 sm:p-8">
            <p className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-widest text-cyan-glow">
              <span>{project.category}</span>
              <span className="h-1 w-1 rounded-full bg-cyan-glow/60" aria-hidden="true" />
              <span className="text-muted">{project.year}</span>
            </p>
            <h3 className="mt-3 font-display text-2xl font-bold leading-tight text-bone sm:text-3xl">{project.title}</h3>

            <dl className="mt-5 space-y-2.5 text-sm">
              <div className="flex gap-2.5">
                <Building2 className="h-4 w-4 shrink-0 text-electric-soft" />
                <span><dt className="inline text-muted">Client : </dt><dd className="inline font-medium text-bone">{project.client}</dd></span>
              </div>
              <div className="flex gap-2.5">
                <CalendarDays className="h-4 w-4 shrink-0 text-electric-soft" />
                <span><dt className="inline text-muted">Période : </dt><dd className="inline font-medium text-bone">{project.year}</dd></span>
              </div>
              <div className="flex gap-2.5">
                <PlayCircle className="h-4 w-4 shrink-0 text-electric-soft" />
                <span><dt className="inline text-muted">Contribution : </dt><dd className="inline font-medium text-bone">{project.role}</dd></span>
              </div>
            </dl>

            <div className="mt-5 space-y-3 text-sm leading-relaxed text-muted">
              {project.longDescription.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>

            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies du projet">
              {project.tech.map((tech) => (
                <li key={tech} className="rounded-full border border-electric/30 bg-electric/10 px-3.5 py-1.5 text-xs font-semibold text-electric-soft">
                  {tech}
                </li>
              ))}
            </ul>

            {project.link && (
              <a
                href={project.link.url}
                target="_blank"
                rel="noreferrer"
                className="mt-7 inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-electric to-cyan-glow px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_34px_rgba(249,115,22,0.45)] transition-shadow hover:shadow-[0_10px_40px_rgba(251,191,36,0.55)]"
              >
                <PlayStoreIcon className="h-4 w-4" />
                {project.link.label}
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ---------------- Section ---------------- */

export default function Projects() {
  const [filter, setFilter] = useState<(typeof PROJECT_FILTERS)[number]>("Tous");
  const [selected, setSelected] = useState<Project | null>(null);

  const featured = PROJECTS.find((p) => p.featured)!;
  const rest = PROJECTS.filter((p) => !p.featured);
  const visible = filter === "Tous" ? rest : rest.filter((p) => p.category === filter);
  const showFeatured = filter === "Tous" || filter === featured.category;

  return (
    <section id="realisations" className="relative overflow-hidden py-12 sm:py-14" aria-labelledby="projects-title">
      <div className="absolute left-1/2 top-0 h-[380px] w-[720px] -translate-x-1/2 rounded-full bg-electric/[0.08] blur-[140px]" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          index="03"
          eyebrow="Réalisations"
          headingId="projects-title"
          title={
            <>
              Des projets <span className="text-gradient">concrets</span>, conçus pour répondre à des besoins réels.
            </>
          }
          description="Applications mobiles, plateformes web et sites institutionnels livrés pour des clients et organisations au Bénin. Chaque projet ouvre une fenêtre de présentation détaillée."
          align="center"
        />

        {/* Filtres */}
        <Reveal delay={0.15} className="mt-8">
          <div className="flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filtrer les réalisations">
            {PROJECT_FILTERS.map((f) => {
              const isActive = filter === f;
              return (
                <button
                  key={f}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(f)}
                  className={`relative rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-300 ${
                    isActive ? "text-white" : "text-muted hover:text-bone"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="project-filter"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-electric to-cyan-glow shadow-[0_8px_28px_rgba(249,115,22,0.4)]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{f}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Projet vedette */}
        <AnimatePresence>
          {showFeatured && (
            <motion.article
              layout
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24, transition: { duration: 0.25 } }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="relative mt-12 overflow-hidden rounded-[2rem] border border-electric/25 bg-gradient-to-br from-navy via-navy-2 to-void"
            >
              <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-cyan-glow/15 blur-[100px]" aria-hidden="true" />
              <div className="relative grid items-center gap-10 p-7 sm:p-10 lg:grid-cols-2">
                <div className="relative">
                  <span className="absolute -left-1 top-2 z-10 rounded-full bg-gradient-to-r from-electric to-cyan-glow px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white shadow-[0_10px_30px_rgba(249,115,22,0.5)]">
                    Projet phare
                  </span>
                  <PhoneFrame project={featured} className="max-w-[270px]" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-glow">
                    Mobile · {featured.client} · {featured.year}
                  </p>
                  <h3 className="mt-3 font-display text-3xl font-bold text-bone sm:text-4xl">{featured.title}</h3>
                  <p className="mt-4 max-w-lg leading-relaxed text-muted">{featured.description}</p>
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies du projet phare">
                    {featured.tech.map((tech) => (
                      <li key={tech} className="rounded-full border border-white/[0.1] bg-white/[0.04] px-3.5 py-1.5 text-xs font-semibold text-bone/85">
                        {tech}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7 flex flex-wrap gap-4">
                    {featured.link && (
                      <a
                        href={featured.link.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-electric to-cyan-glow px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_34px_rgba(249,115,22,0.45)]"
                      >
                        <PlayStoreIcon className="h-4 w-4" /> Découvrir sur Google Play
                      </a>
                    )}
                    <button
                      onClick={() => setSelected(featured)}
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-bone transition-colors hover:border-cyan-glow/50"
                    >
                      Détails du projet <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.article>
          )}
        </AnimatePresence>

        {/* Grille des autres projets */}
        <motion.div layout className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index + (showFeatured ? 1 : 0)} onOpen={setSelected} />
            ))}
          </AnimatePresence>
        </motion.div>

        {visible.length === 0 && (
          <p className="mt-12 text-center text-muted">Aucun projet dans cette catégorie pour le moment.</p>
        )}
      </div>

      <AnimatePresence>{selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}</AnimatePresence>
    </section>
  );
}
