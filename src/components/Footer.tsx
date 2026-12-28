import { ArrowUp, Mail } from "lucide-react";
import Magnetic from "./ui/Magnetic";
import { GithubIcon, WhatsappIcon } from "./icons";
import { CONTACT_INFO, NAV_LINKS } from "../data/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.06] bg-[#060910]" aria-label="Pied de page">
      <div className="absolute -top-24 left-1/2 h-56 w-[640px] -translate-x-1/2 rounded-full bg-electric/10 blur-[120px]" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-8 xl:flex-row xl:items-center xl:gap-10">
          <div>
            <a href="#accueil" className="flex items-center gap-3" aria-label="Retour en haut — Damien Babatoundé JOB">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-electric to-cyan-glow font-display text-sm font-bold text-white shadow-[0_0_24px_rgba(249,115,22,0.45)]">
                DJ
              </span>
              <span className="font-display text-xl font-semibold tracking-tight text-bone">
                Damien <span className="text-gradient">Babatoundé</span> JOB
              </span>
            </a>
            <p className="mt-3 text-sm text-muted">Développeur Web &amp; Mobile — Full Stack Developer</p>
            <p className="mt-1 font-presentation text-sm italic text-muted">« Votre vision. Mon expertise. Des solutions qui font la différence. »</p>
          </div>

          <nav className="w-full overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden xl:w-auto xl:max-w-full" aria-label="Navigation du pied de page">
            <ul className="flex w-max min-w-full flex-nowrap items-center gap-x-2 sm:gap-x-4 xl:w-auto xl:min-w-0 xl:gap-x-4 2xl:gap-x-5">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a href={link.href} className="block whitespace-nowrap text-[10px] text-muted transition-colors hover:text-cyan-glow sm:text-sm">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={CONTACT_INFO.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub de Damien Babatoundé JOB"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-muted transition-all hover:border-cyan-glow/50 hover:text-bone"
            >
              <GithubIcon className="h-5 w-5" />
            </a>
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              aria-label="Envoyer un email à Damien Babatoundé JOB"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-muted transition-all hover:border-cyan-glow/50 hover:text-bone"
            >
              <Mail className="h-5 w-5" />
            </a>
            <a
              href={`https://wa.me/${CONTACT_INFO.phoneIntl}`}
              target="_blank"
              rel="noreferrer"
              aria-label="Contacter Damien Babatoundé JOB sur WhatsApp"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-muted transition-all hover:border-[#25D366]/60 hover:text-bone"
            >
              <WhatsappIcon className="h-5 w-5" />
            </a>
            <Magnetic>
              <a
                href="#accueil"
                aria-label="Retour en haut de page"
                className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-electric to-cyan-glow text-white shadow-[0_10px_30px_rgba(249,115,22,0.45)]"
              >
                <ArrowUp className="h-5 w-5" />
              </a>
            </Magnetic>
          </div>
        </div>

        <div className="mt-10 flex justify-center border-t border-white/[0.06] pt-8 text-center text-xs text-muted-2">
          <p>© {year} Damien Babatoundé JOB — Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
