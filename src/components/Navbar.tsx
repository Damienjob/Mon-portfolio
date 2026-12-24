import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Check, Download, Mail, Menu, X } from "lucide-react";
import { GithubIcon } from "./icons";
import { NAV_LINKS } from "../data/site";
import Magnetic from "./ui/Magnetic";
import { assetUrl } from "../utils/assetUrl";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("accueil");
  const [cvStarted, setCvStarted] = useState(false);
  const cvToastTimer = useRef<number | undefined>(undefined);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    NAV_LINKS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => () => window.clearTimeout(cvToastTimer.current), []);

  const showDownloadFeedback = () => {
    setCvStarted(true);
    window.clearTimeout(cvToastTimer.current);
    cvToastTimer.current = window.setTimeout(() => setCvStarted(false), 2200);
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? "glass shadow-[0_10px_40px_rgba(0,0,0,0.35)]" : "bg-transparent"
        }`}
      >
        {/* Barre de progression du défilement */}
        <motion.div
          className="absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-electric via-cyan-glow to-electric"
          style={{ scaleX: progress }}
          aria-hidden="true"
        />
        <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6" aria-label="Navigation principale">
          {/* Logo */}
          <a href="#accueil" className="group flex items-center gap-3" aria-label="Damien Babatoundé JOB — Accueil">
            <span className="relative grid h-10 w-10 place-items-center overflow-hidden rounded-xl bg-gradient-to-br from-electric to-cyan-glow font-display text-sm font-bold tracking-tight text-white shadow-[0_0_24px_rgba(249,115,22,0.45)] transition-transform duration-300 group-hover:scale-105">
              DJ
            </span>
            <span className="hidden flex-col leading-tight sm:flex">
              <span className="font-display text-[15px] font-semibold tracking-wide text-bone">Damien Job</span>
              <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-muted">Développeur Full Stack</span>
            </span>
          </a>

          {/* Liens desktop */}
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  aria-current={active === link.id ? "true" : undefined}
                  className={`relative rounded-full px-4 py-2 text-[13.5px] font-medium transition-colors duration-300 ${
                    active === link.id ? "text-bone" : "text-muted hover:text-bone"
                  }`}
                >
                  {link.label}
                  {active === link.id && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 -z-10 rounded-full bg-white/[0.06] ring-1 ring-white/10"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <Magnetic className="hidden md:block">
              <a
                href={assetUrl("/CV_Damien%20Babatounde%CC%81_JOB.pdf")}
                download="CV_Damien Babatoundé_JOB.pdf"
                onClick={showDownloadFeedback}
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-electric to-cyan-glow px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-[0_8px_30px_rgba(249,115,22,0.4)] transition-shadow hover:shadow-[0_8px_36px_rgba(251,191,36,0.55)]"
              >
                <Download className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                Télécharger le CV
              </a>
            </Magnetic>

            <button
              className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-bone lg:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Menu mobile plein écran */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, clipPath: "circle(0% at 92% 40px)" }}
            animate={{ opacity: 1, clipPath: "circle(150% at 92% 40px)" }}
            exit={{ opacity: 0, clipPath: "circle(0% at 92% 40px)" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col bg-[#080b12]/97 backdrop-blur-2xl lg:hidden"
          >
            <div className="grid-bg absolute inset-0 opacity-60" aria-hidden="true" />
            <div className="relative flex flex-1 flex-col justify-center px-8 pt-24">
              <ul className="space-y-1">
                {NAV_LINKS.map((link, i) => (
                  <motion.li
                    key={link.id}
                    initial={{ opacity: 0, x: -28 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ delay: 0.12 + i * 0.06, duration: 0.45, ease: "easeOut" }}
                  >
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={`flex items-baseline gap-4 py-3 font-display text-4xl font-semibold tracking-tight transition-colors ${
                        active === link.id ? "text-gradient" : "text-bone/90 hover:text-cyan-glow"
                      }`}
                    >
                      <span className="font-presentation text-xs font-semibold tracking-widest text-muted">
                        0{i + 1}
                      </span>
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.45 }}
                className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8"
              >
                <a
                  href={assetUrl("/CV_Damien%20Babatounde%CC%81_JOB.pdf")}
                  download="CV_Damien Babatoundé_JOB.pdf"
                  onClick={() => {
                    showDownloadFeedback();
                    setOpen(false);
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-electric to-cyan-glow px-6 py-3.5 font-semibold text-white"
                >
                  <Download className="h-4 w-4" /> Télécharger le CV
                </a>
                <div className="flex items-center justify-center gap-6 text-sm text-muted">
                  <a href="https://github.com/Damienjob" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-bone">
                    <GithubIcon className="h-4 w-4" /> GitHub
                  </a>
                  <a href="mailto:jobdamien6@gmail.com" className="inline-flex items-center gap-2 hover:text-bone">
                    <Mail className="h-4 w-4" /> Email
                  </a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {cvStarted && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="fixed right-4 top-20 z-[70] inline-flex items-center gap-2 rounded-full border border-white/10 bg-navy/95 px-4 py-2.5 text-sm font-medium text-bone shadow-xl backdrop-blur-xl sm:right-6"
          >
            <Check className="h-4 w-4 text-cyan-glow" /> Téléchargement du CV lancé
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
