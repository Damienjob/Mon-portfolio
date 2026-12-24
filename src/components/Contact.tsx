import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Clock3, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import { GithubIcon } from "./icons";
import { CONTACT_INFO } from "../data/site";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: FormState = { name: "", email: "", subject: "Projet web", message: "" };

const INFO_CARDS = [
  {
    icon: Mail,
    label: "Email",
    value: CONTACT_INFO.email,
    href: `mailto:${CONTACT_INFO.email}`,
    hint: "Réponse sous 24 à 48 h",
  },
  {
    icon: Phone,
    label: "Téléphone",
    value: CONTACT_INFO.phone,
    href: `tel:+${CONTACT_INFO.phoneIntl}`,
    hint: "Appel ou WhatsApp",
  },
  {
    icon: MapPin,
    label: "Localisation",
    value: CONTACT_INFO.location,
    href: "https://maps.google.com/?q=Cotonou,+Bénin",
    hint: "Télétravail & déplacements",
  },
  {
    icon: GithubIcon,
    label: "GitHub",
    value: "github.com/Damienjob",
    href: CONTACT_INFO.github,
    hint: "Code et projets open",
  },
];

const SUBJECTS = ["Projet web", "Application mobile", "Plateforme sur mesure", "Collaboration", "Autre demande"];

export default function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const setField = (key: keyof FormState, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 2) next.name = "Veuillez indiquer votre nom.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = "Adresse email invalide.";
    if (form.message.trim().length < 10) next.message = "Votre message doit contenir au moins 10 caractères.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 10_000);
    try {
      const payload = new URLSearchParams({
        name: form.name.trim(),
        email: form.email.trim(),
        subject: form.subject,
        message: form.message.trim(),
        _subject: `Portfolio — ${form.subject}`,
        _template: "table",
        _url: window.location.href,
      });
      const response = await fetch(`https://formsubmit.co/ajax/${CONTACT_INFO.email}`, {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: payload,
        signal: controller.signal,
      });

      const result = await response.json().catch(() => null) as { success?: boolean | string } | null;
      if (!response.ok || result?.success === false || result?.success === "false") {
        throw new Error("L'envoi a échoué.");
      }
      setStatus("sent");
    } catch {
      setStatus("error");
    } finally {
      window.clearTimeout(timeout);
    }
  };

  const reset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setStatus("idle");
  };

  const inputClass = (hasError?: string) =>
    `w-full rounded-xl border bg-void/60 px-4 py-3.5 text-sm text-bone placeholder:text-muted-2 transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-glow/60 ${
      hasError ? "border-red-400/60" : "border-white/10 hover:border-white/20 focus:border-cyan-glow/50"
    }`;

  return (
    <section id="contact" className="relative overflow-hidden py-12 sm:py-14" aria-labelledby="contact-title">
      <div className="absolute left-1/2 top-10 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-electric/10 blur-[150px]" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          index="06"
          eyebrow="Contact"
          headingId="contact-title"
          title={
            <>
              Une idée, un projet ou une ambition numérique ?{" "}
              <span className="text-gradient">Donnons-lui vie ensemble.</span>
            </>
          }
          description="Parlons de votre projet : application mobile, plateforme web, refonte ou collaboration. Je réponds personnellement à chaque message."
          align="center"
        />

        <div className="mt-7 grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8">
          {/* Informations */}
          <div>
            <div className="grid gap-4 sm:grid-cols-2">
              {INFO_CARDS.map((card, i) => (
                <Reveal key={card.label} delay={i * 0.07}>
                  <a
                    href={card.href}
                    target={card.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="glow-card group block rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-electric/40"
                  >
                    <span className="relative z-10 grid h-11 w-11 place-items-center rounded-xl border border-electric/25 bg-electric/10 text-electric-soft transition-colors group-hover:text-cyan-glow">
                      <card.icon className="h-5 w-5" />
                    </span>
                    <span className="relative z-10 mt-4 block text-xs font-semibold uppercase tracking-widest text-muted">{card.label}</span>
                    <span className="relative z-10 mt-1 block break-all font-display text-[15px] font-semibold text-bone">{card.value}</span>
                    <span className="relative z-10 mt-1 block text-xs text-muted">{card.hint}</span>
                  </a>
                </Reveal>
              ))}
            </div>

            

            <Reveal delay={0.25}>
              <p className="mt-6 flex items-center gap-2 text-sm text-muted">
                <Clock3 className="h-4 w-4 text-cyan-glow" />
                Disponible pour missions freelance et opportunités en entreprise.
              </p>
            </Reveal>
          </div>

          {/* Formulaire */}
          <Reveal delay={0.1}>
            <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.025] p-6 sm:p-8">
              <AnimatePresence mode="wait">
                {status === "sent" ? (
                  <motion.div
                    key="sent"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="flex min-h-[460px] flex-col items-center justify-center text-center"
                    role="status"
                    aria-live="polite"
                  >
                    <motion.span
                      initial={{ scale: 0, rotate: -20 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 200, damping: 14, delay: 0.1 }}
                      className="grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-electric to-cyan-glow text-white shadow-[0_16px_50px_rgba(249,115,22,0.5)]"
                    >
                      <CheckCircle2 className="h-10 w-10" />
                    </motion.span>
                    <h3 className="mt-6 font-display text-2xl font-semibold text-bone">Message envoyé !</h3>
                    <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
                      Merci <strong className="text-bone">{form.name.split(" ")[0]}</strong> — votre message concernant « {form.subject} »
                      a bien été pris en compte. Je vous répondrai très vite.
                    </p>
                    <button
                      onClick={reset}
                      className="mt-7 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-bone transition-colors hover:border-cyan-glow/50"
                    >
                      Envoyer un autre message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -12 }}
                    onSubmit={onSubmit}
                    noValidate
                    className="space-y-5"
                  >
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-bone">
                          Nom complet <span className="text-cyan-glow" aria-hidden="true">*</span>
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          autoComplete="name"
                          placeholder="Votre nom"
                          value={form.name}
                          onChange={(e) => setField("name", e.target.value)}
                          aria-invalid={!!errors.name}
                          aria-describedby={errors.name ? "contact-name-error" : undefined}
                          className={inputClass(errors.name)}
                        />
                        {errors.name && <p id="contact-name-error" className="mt-2 text-xs text-red-400">{errors.name}</p>}
                      </div>
                      <div>
                        <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-bone">
                          Adresse email <span className="text-cyan-glow" aria-hidden="true">*</span>
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          autoComplete="email"
                          placeholder="vous@exemple.com"
                          value={form.email}
                          onChange={(e) => setField("email", e.target.value)}
                          aria-invalid={!!errors.email}
                          aria-describedby={errors.email ? "contact-email-error" : undefined}
                          className={inputClass(errors.email)}
                        />
                        {errors.email && <p id="contact-email-error" className="mt-2 text-xs text-red-400">{errors.email}</p>}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-subject" className="mb-2 block text-sm font-medium text-bone">
                        Type de projet
                      </label>
                      <select
                        id="contact-subject"
                        value={form.subject}
                        onChange={(e) => setField("subject", e.target.value)}
                        className={`${inputClass()} appearance-none bg-navy`}
                      >
                        {SUBJECTS.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-bone">
                        Message <span className="text-cyan-glow" aria-hidden="true">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        placeholder="Parlez-moi de votre projet, de vos objectifs et de vos délais…"
                        value={form.message}
                        onChange={(e) => setField("message", e.target.value)}
                        aria-invalid={!!errors.message}
                        aria-describedby={errors.message ? "contact-message-error" : undefined}
                        className={`${inputClass(errors.message)} resize-none`}
                      />
                      {errors.message && <p id="contact-message-error" className="mt-2 text-xs text-red-400">{errors.message}</p>}
                    </div>

                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-electric to-cyan-glow px-7 py-4 text-sm font-semibold text-white shadow-[0_12px_40px_rgba(249,115,22,0.45)] transition-opacity disabled:opacity-70"
                    >
                      {status === "sending" ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" /> Envoi en cours…
                        </>
                      ) : (
                        <>
                          Envoyer le message
                          <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                        </>
                      )}
                    </button>
                    {status === "error" && (
                      <p className="text-center text-sm text-red-300" role="alert">
                        L’envoi n’a pas abouti après 10 secondes. Réessayez ou écrivez directement à{" "}
                        <a className="underline underline-offset-2" href={`mailto:${CONTACT_INFO.email}`}>{CONTACT_INFO.email}</a>.
                      </p>
                    )}
                    <p className="text-center text-xs text-muted-2">
                      Vos informations restent confidentielles et ne sont utilisées que pour vous répondre.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
