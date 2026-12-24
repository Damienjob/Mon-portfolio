import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import Cursor from "./components/effects/Cursor";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { WhatsappIcon } from "./components/icons";
import { CONTACT_INFO } from "./data/site";

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="fixed bottom-6 right-6 z-[60] flex items-center gap-3"
        >
          <a
            href={`https://wa.me/${CONTACT_INFO.phoneIntl}`}
            target="_blank"
            rel="noreferrer"
            aria-label="Contacter Damien sur WhatsApp"
            className="grid h-12 w-12 place-items-center rounded-full border border-[#25D366]/35 bg-navy/90 text-[#25D366] shadow-[0_14px_36px_rgba(0,0,0,0.4)] backdrop-blur-xl transition-colors hover:border-[#25D366]/60 hover:bg-[#25D366]/10"
          >
            <WhatsappIcon className="h-5 w-5" />
          </a>
          <a
            href="#accueil"
            aria-label="Retour en haut de page"
            className="grid h-12 w-12 place-items-center rounded-full border border-white/15 bg-navy/85 text-bone shadow-[0_14px_36px_rgba(0,0,0,0.5)] backdrop-blur-xl transition-colors hover:border-cyan-glow/60 hover:text-cyan-glow"
          >
            <ArrowUp className="h-5 w-5" />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <div className="relative min-h-screen bg-void text-bone antialiased">
      <div className="noise-overlay" aria-hidden="true" />
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
