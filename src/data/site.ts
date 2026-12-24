import {
  Code2,
  Braces,
  Palette,
  Server,
  Database,
  Smartphone,
  Wrench,
  Cloud,
  Network,
  GraduationCap,
  BookOpen,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */

export interface NavLink {
  label: string;
  href: string;
  id: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: "Accueil", href: "#accueil", id: "accueil" },
  { label: "À propos", href: "#a-propos", id: "a-propos" },
  { label: "Compétences", href: "#competences", id: "competences" },
  { label: "Réalisations", href: "#realisations", id: "realisations" },
  { label: "Expériences", href: "#experiences", id: "experiences" },
  { label: "Formation", href: "#formation", id: "formation" },
  { label: "Contact", href: "#contact", id: "contact" },
];

/* ------------------------------------------------------------------ */
/* Projets                                                             */
/* ------------------------------------------------------------------ */

export type ProjectDevice = "mobile" | "web" | "both";
export type ProjectCategory = "Mobile" | "Web" | "Full-Stack" | "Institutionnel";

export interface Project {
  id: string;
  title: string;
  client: string;
  category: ProjectCategory;
  device: ProjectDevice;
  year: string;
  image?: string;
  mockKind?: "video" | "website";
  description: string;
  longDescription: string[];
  tech: string[];
  role: string;
  featured?: boolean;
  link?: { label: string; url: string };
}

export const PROJECTS: Project[] = [
  {
    id: "emploi-plus",
    title: "Emploi+ / Stages Bénin",
    client: "Emploi+",
    category: "Mobile",
    device: "mobile",
    year: "2025",
    image: "/images/projects/emploi-mock.svg",
    description:
      "Application mobile de recherche d'emploi et de stages, permettant de mettre en relation candidats et entreprises au Bénin.",
    longDescription: [
      "Emploi+ est une application mobile pensée pour le marché béninois : les candidats publient et consultent des offres d'emploi et de stage, tandis que les entreprises référencent leurs opportunités et identifient des profils pertinents.",
      "Conçue avec une attention particulière à l'expérience mobile — recherche rapide, parcours fluide, interface claire — l'application vise à simplifier la rencontre entre talent et employeurs, du premier clic à la prise de contact.",
    ],
    tech: ["Flutter", "Dart", "Firebase", "API REST"],
    role: "Développement mobile",
    featured: true,
    link: {
      label: "Découvrir sur Google Play",
      url: "https://play.google.com/store/apps/details?id=com.emploiplus.app",
    },
  },
  {
    id: "assurance-itsm",
    title: "Plateforme de Gestion d'Assurance",
    client: "ITSM-Bénin",
    category: "Web",
    device: "web",
    year: "2025",
    image: "/images/projects/assurance-mock.svg",
    description:
      "Solution web permettant la gestion des dépôts d'assurance et le suivi du renouvellement des contrats.",
    longDescription: [
      "Plateforme web développée pour ITSM-Bénin afin de centraliser la gestion des dépôts d'assurance et de suivre le renouvellement des contrats en toute simplicité.",
      "La solution comprend un tableau de bord de gestion, le suivi de la clientèle et des processus d'assurance automatisés, avec une API REST connectée au back-end Laravel.",
    ],
    tech: ["Laravel", "PHP", "MySQL", "API REST"],
    role: "Développement web full stack",
  },
  {
    id: "paiement-itsm",
    title: "Application Mobile de Paiement",
    client: "ITSM-Bénin",
    category: "Mobile",
    device: "mobile",
    year: "2025",
    image: "/images/projects/paiement-mock.svg",
    description:
      "Application mobile permettant de consulter les dépôts et de réaliser des paiements en toute sécurité.",
    longDescription: [
      "Application mobile Flutter développée pour ITSM-Bénin, elle permet aux utilisateurs de consulter leurs dépôts d'assurance et d'effectuer des paiements de manière sécurisée et intuitive.",
      "L'interface privilégie la clarté et la rapidité : accès direct aux dépôts, confirmation de paiement lisible et parcours réduit au strict nécessaire.",
    ],
    tech: ["Flutter", "Dart", "Laravel", "API de paiement", "API REST"],
    role: "Développement mobile",
  },
  {
    id: "agenda-pastoral",
    title: "Application de Gestion d'Agenda Pastoral",
    client: "ITSM-Bénin",
    category: "Mobile",
    device: "mobile",
    year: "2025",
    image: "/images/projects/agenda-mock.svg",
    description:
      "Solution mobile de gestion des rendez-vous, de consultation d'agenda et de suivi financier.",
    longDescription: [
      "Conçue pour les réalités pastorales, cette application mobile centralise la gestion des rendez-vous et l'agenda, tout en intégrant un suivi financier clair et accessible.",
      "Développée en Flutter avec une API REST Laravel, elle offre une consultation d'agenda fluide et une visibilité immédiate sur les activités et les finances.",
    ],
    tech: ["Flutter", "Dart", "Laravel", "MySQL", "API REST"],
    role: "Développement mobile",
  },
  {
    id: "transport-smartapps",
    title: "Application Mobile de Transport",
    client: "SmartApps",
    category: "Mobile",
    device: "mobile",
    year: "2024 — 2025",
    image: "/images/projects/transport-mock.svg",
    description:
      "Application facilitant la mise en relation entre conducteurs et clients, avec gestion des trajets et paiements.",
    longDescription: [
      "Application de transport développée pour SmartApps, elle met en relation conducteurs et clients avec une géolocalisation en temps réel, une réservation instantanée et un système de paiement intégré.",
      "L'application gère les trajets de bout en bout : demande de course, suivi en direct, facturation et paiement, le tout dans une interface pensée pour une utilisation quotidienne.",
    ],
    tech: ["Flutter", "Dart", "Laravel", "MySQL", "Google Maps", "Temps réel"],
    role: "Développement web et mobile",
  },
  {
    id: "cv-kapital",
    title: "Plateforme de Création de CV",
    client: "Kapital Humain et Conseil",
    category: "Full-Stack",
    device: "web",
    year: "2024",
    image: "/images/projects/cv-builder-mock.svg",
    description:
      "Plateforme React.js et Django permettant la création et la personnalisation de CV grâce au glisser-déposer.",
    longDescription: [
      "Plateforme de création de CV développée pour Kapital Humain et Conseil : les utilisateurs construisent et personnalisent leurs CV grâce à un glisser-déposer avancé, avec des modèles professionnels et un export PDF.",
      "Le front-end React.js assure une édition fluide et réactive, tandis que le back-end Django gère les données et la génération des documents. Une attention particulière a été portée à l'accessibilité du parcours, du premier jet à l'export final.",
    ],
    tech: ["React.js", "Django", "Python", "Glisser-déposer", "Export PDF"],
    role: "Développement front-end",
  },
  {
    id: "visio",
    title: "Plateforme de Visioconférence",
    client: "Projet personnel",
    category: "Full-Stack",
    device: "both",
    year: "2024",
    image: "/images/projects/visio-mock.svg",
    description:
      "Solution de visioconférence développée avec React.js et Firebase, pour des réunions en temps réel.",
    longDescription: [
      "Plateforme de visioconférence développée avec React.js et Firebase, avec un streaming HD et des fonctionnalités de collaboration en temps réel.",
      "L'architecture s'appuie sur WebRTC pour la communication temps réel et sur Firebase pour l'authentification, la signalisation et la synchronisation des sessions.",
    ],
    tech: ["React.js", "Firebase", "WebRTC", "Temps réel"],
    role: "Développement full stack",
  },
  {
    id: "contacts-smartapps",
    title: "Plateforme de Gestion des Contacts",
    client: "SmartApps",
    category: "Web",
    device: "web",
    year: "2024 — 2025",
    image: "/images/projects/contacts-mock.svg",
    description:
      "Application web permettant la mise à jour des contacts avec prise en charge des fichiers CSV et VCF.",
    longDescription: [
      "Application web développée pour SmartApps afin de mettre à jour les contacts en masse, avec une prise en charge complète des fichiers CSV et VCF (vCard).",
      "Elle permet notamment l'ajout automatique de l'indice 01 à la nouvelle numérotation béninoise, l'importation et l'exportation par lots, ainsi qu'un traitement automatisé des contacts de façon intuitive.",
    ],
    tech: ["React.js", "CSV", "VCF", "Automatisation", "Traitement par lots"],
    role: "Développement web",
  },
  {
    id: "fondation-divine",
    title: "Fondation Divine Miséricorde",
    client: "Fondation Divine Miséricorde",
    category: "Institutionnel",
    device: "web",
    year: "2024",
    image: "/images/projects/fondation-mock.svg",
    description:
      "Site web institutionnel avec espace public et interface d'administration sécurisée.",
    longDescription: [
      "Site web complet créé pour la Fondation Divine Miséricorde, composé de deux parties distinctes : un espace public permettant de visualiser les activités, services, publications et actualités de la fondation.",
      "Un espace administrateur sécurisé complète la plateforme pour la gestion des activités, publications, emails et contenus du site.",
    ],
    tech: ["PHP", "MySQL", "Tailwind CSS", "Panneau d'administration"],
    role: "Développement web",
  },
  {
    id: "collectif-refugies",
    title: "Collectif Agir pour les Réfugiés",
    client: "Collectif Agir pour les Réfugiés",
    category: "Institutionnel",
    device: "web",
    year: "Depuis 2022",
    image: "/images/projects/refugies-mock.svg",
    description:
      "Site web de présentation des activités, de communication et de gestion des contenus du collectif.",
    longDescription: [
      "Site web dynamique développé bénévolement pour le Collectif Agir pour les Réfugiés, afin de promouvoir ses actions, sensibiliser le public et faciliter la communication avec les bénéficiaires et les partenaires.",
      "Le site comprend la présentation des missions et activités, la publication d'actualités et d'événements, un formulaire de contact et d'aide, ainsi qu'un espace d'administration pour la gestion des contenus.",
    ],
    tech: ["PHP", "MySQL", "Bootstrap", "JavaScript"],
    role: "Développement web bénévole",
  },
  {
    id: "location-immobiliere",
    title: "Application Mobile de Location",
    client: "Projet immobilier",
    category: "Mobile",
    device: "mobile",
    year: "—",
    image: "/images/projects/location.jpg.svg",
    description:
      "Application pour rechercher et louer des chambres et des logements, avec un espace dédié aux propriétaires.",
    longDescription: [
      "Les locataires peuvent parcourir les chambres et autres biens disponibles, consulter les annonces et envoyer une demande de location.",
      "Les propriétaires disposent d'un espace pour publier leurs biens et suivre les demandes reçues.",
    ],
    tech: [],
    role: "Application mobile de location",
  },
  {
    id: "sagageni-vitrine",
    title: "Site Vitrine SAGAGENI",
    client: "SAGAGENI SARL",
    category: "Web",
    device: "web",
    year: "—",
    image: "/images/projects/sagageni-vitrine.svg",
    description:
      "Site public de courtage en transit et douane : présentation des services, de l'entreprise et demande de devis en ligne.",
    longDescription: [
      "Site vitrine pour SAGAGENI SARL, société de courtage en transit et douane basée à Porto-Novo. Il présente les services d'import, d'export, de transit et de dédouanement, ainsi que l'entreprise, ses valeurs et sa zone d'intervention.",
      "Le formulaire de devis recueille les informations sur le client, la marchandise et le transport, puis transmet la demande à l'API Laravel. Le site comprend aussi un parcours de service en quatre étapes et des animations au défilement.",
    ],
    tech: ["React", "TypeScript", "Vite", "React Router", "TanStack Query", "Laravel API"],
    role: "Développement du site vitrine",
  },
  {
    id: "sagageni-app",
    title: "Application Mobile SAGAGENI",
    client: "SAGAGENI SARL",
    category: "Mobile",
    device: "mobile",
    year: "—",
    image: "/images/projects/sagageni-app.svg",
    description:
      "Application client pour suivre les opérations de transit, consulter les documents et échanger avec son agent.",
    longDescription: [
      "L'application accompagne les clients SAGAGENI du premier accès à la gestion de leur profil : inscription, connexion et récupération du mot de passe.",
      "Le tableau de bord donne accès aux dossiers et à leur progression, aux documents, à la messagerie avec l'agent dédié, aux demandes de devis, aux factures et aux notifications push.",
    ],
    tech: ["Flutter", "Riverpod", "GoRouter"],
    role: "Développement de l'application mobile",
  },
];

export const PROJECT_FILTERS = ["Tous", "Mobile", "Web", "Full-Stack", "Institutionnel"] as const;

/* ------------------------------------------------------------------ */
/* Compétences                                                         */
/* ------------------------------------------------------------------ */

export interface SkillItem {
  name: string;
  description: string;
  icon?: string; // simpleicons CDN slug
  color?: string;
  fallback?: LucideIcon;
}

export interface SkillCategory {
  id: string;
  label: string;
  icon: LucideIcon;
  items: SkillItem[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "frontend",
    label: "Frontend",
    icon: Code2,
    items: [
      { name: "HTML5", description: "Structures sémantiques et accessibles pour des interfaces durables.", icon: "html5", color: "E34F26" },
      { name: "CSS3", description: "Animations, transitions et mise en page responsive maîtrisée.", icon: "css3", color: "1572B6" },
      { name: "JavaScript", description: "Logique applicative, DOM et interactions temps réel.", icon: "javascript", color: "F7DF1E" },
      { name: "React.js", description: "Applications web dynamiques et interfaces composables.", icon: "react", color: "61DAFB" },
      { name: "Vue.js", description: "Développement d'applications complexes et réactives.", icon: "vuedotjs", color: "42D392" },
      { name: "Bootstrap", description: "Intégration rapide de composants web robustes.", icon: "bootstrap", color: "7952B3" },
      { name: "Tailwind CSS", description: "Design systems utilitaires, rapides et cohérents.", icon: "tailwindcss", color: "38BDF8" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    icon: Server,
    items: [
      { name: "PHP", description: "Applications web dynamiques et services métier.", icon: "php", color: "777BB4" },
      { name: "Laravel", description: "APIs REST et applications robustes, architecture MVC.", icon: "laravel", color: "FF2D20" },
      { name: "Python", description: "Logique métier, automatisation et scripts d'analyse.", icon: "python", color: "3776AB" },
      { name: "Django", description: "Plateformes complètes, authentification et administration.", icon: "django", color: "092E20" },
    ],
  },
  {
    id: "mobile",
    label: "Mobile",
    icon: Smartphone,
    items: [
      { name: "Flutter", description: "Applications mobiles multiplateformes performantes.", icon: "flutter", color: "02569A" },
      { name: "Dart", description: "Langage natif de Flutter pour des apps rapides.", icon: "dart", color: "00A4EF" },
    ],
  },
  {
    id: "database",
    label: "Database",
    icon: Database,
    items: [
      { name: "MySQL", description: "Conception et optimisation de bases de données relationnelles.", icon: "mysql", color: "00618A" },
      { name: "PostgreSQL", description: "Données complexes et requêtes performantes.", icon: "postgresql", color: "4169E1" },
    ],
  },
  {
    id: "tools",
    label: "Tools & Autres",
    icon: Wrench,
    items: [
      { name: "Git", description: "Gestion de versions et collaboration propre.", icon: "git", color: "F05033" },
      { name: "GitHub", description: "Dépôts, revues de code et déploiements continus.", icon: "github", color: "F5F7FA" },
      { name: "Firebase", description: "Authentification, base temps réel et hébergement.", icon: "firebase", color: "FFCA28" },
      { name: "WordPress", description: "Sites éditoriaux et gestion de contenu.", icon: "wordpress", color: "21759B" },
      { name: "UML", description: "Modélisation des solutions avant le code.", fallback: Network },
      { name: "Canva", description: "Identité visuelle, affiches et supports de communication.", icon: "canva", color: "00C4CC" },
      { name: "Hébergement & Déploiement", description: "Mise en ligne, configuration et maintenance de sites.", fallback: Cloud },
      { name: "UI/UX Design", description: "Parcours utilisateurs et interfaces centrées sur l'humain.", fallback: Palette },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Expériences                                                         */
/* ------------------------------------------------------------------ */

export interface Experience {
  period: string;
  role: string;
  company: string;
  location: string;
  current?: boolean;
  description: string[];
  tags: string[];
}

export const EXPERIENCES: Experience[] = [
  {
    period: "Depuis janvier 2026",
    role: "Développeur Web et Mobile",
    company: "FHC Groupe SARL",
    location: "Cotonou, Bénin",
    current: true,
    description: [
      "Développement et maintenance d'applications web et mobiles pour les besoins du groupe.",
      "Conception d'interfaces performantes et d'API connectées aux services métier.",
    ],
    tags: ["Web", "Mobile", "API"],
  },
  {
    period: "Février — Juillet 2025",
    role: "Développeur Web et Mobile / Graphiste",
    company: "ITSM-Bénin",
    location: "Cotonou, Bénin",
    description: [
      "Architecture et développement d'applications web complexes et d'écosystèmes mobiles avec systèmes de paiement.",
      "Solutions de gestion pour le secteur religieux : assurance, agenda pastoral et paiements.",
      "Direction artistique et création d'identités de marque.",
    ],
    tags: ["Flutter", "Laravel", "Paiement", "Design"],
  },
  {
    period: "Décembre 2024 — Mars 2025",
    role: "Développeur Web et Mobile / Graphiste",
    company: "SmartApps",
    location: "Cotonou, Bénin",
    description: [
      "Développement de solutions d'automatisation et d'applications de transport nouvelle génération.",
      "Plateforme de gestion des contacts avec importation CSV et VCF.",
      "Leadership créatif sur les produits et leurs interfaces.",
    ],
    tags: ["Flutter", "React", "Automatisation"],
  },
  {
    period: "Octobre 2023 — Octobre 2024",
    role: "Développeur Front-end",
    company: "Kapital Humain et Conseil",
    location: "Cotonou, Bénin",
    description: [
      "Architecture frontend avec React.js et backend avec Django.",
      "Implémentation de fonctionnalités de glisser-déposer avancées pour la plateforme de création de CV.",
      "Mentorat et accompagnement d'équipes de développeurs.",
    ],
    tags: ["React.js", "Django", "Drag & Drop"],
  },
  {
    period: "Mars — Septembre 2023",
    role: "Stagiaire développeur web",
    company: "Kapital Humain et Conseil",
    location: "Cotonou, Bénin",
    description: [
      "Développement full-stack avec des technologies modernes.",
      "Intégration d'interfaces utilisateur interactives et optimisation des performances et de l'UX.",
      "Maîtrise de Vue.js pour des applications complexes.",
    ],
    tags: ["Vue.js", "Full Stack", "UX"],
  },
  {
    period: "Février — Juillet 2022",
    role: "Stage en développement web et mobile",
    company: "TPapy Consulting Educational Center",
    location: "Porto-Novo, Bénin",
    description: [
      "Création de sites internet et d'applications web et mobiles.",
      "Mise à niveau sur les frameworks Laravel et Symfony, modélisation UML des solutions informatiques.",
    ],
    tags: ["Laravel", "Symfony", "UML"],
  },
  {
    period: "Depuis 2023",
    role: "Développeur Web et Mobile — Freelance",
    company: "Freelance",
    location: "Bénin",
    current: true,
    description: [
      "Développement de solutions web et mobiles sur mesure pour des clients variés.",
      "Accompagnement des clients, de l'idée à la mise en ligne.",
    ],
    tags: ["Freelance", "Sur mesure"],
  },
  {
    period: "Depuis janvier 2022",
    role: "Développeur bénévole",
    company: "Collectif Agir pour les Réfugiés",
    location: "Cotonou, Bénin",
    current: true,
    description: [
      "Création et gestion du site web du collectif, communication digitale et support technique.",
    ],
    tags: ["Bénévolat", "PHP", "Communication"],
  },
];

/* ------------------------------------------------------------------ */
/* Formation                                                           */
/* ------------------------------------------------------------------ */

export interface Education {
  degree: string;
  school: string;
  period: string;
  location: string;
  description: string;
  icon: LucideIcon;
  accent: string;
}

export const EDUCATION: Education[] = [
  {
    degree: "Licence Professionnelle en Système Informatique et Logiciel",
    school: "Université LES COURS SONOU",
    period: "2019 — 2022",
    location: "Porto-Novo, Bénin",
    description:
      "Formation complète en développement logiciel, architecture système, gestion de projet et technologies émergentes.",
    icon: GraduationCap,
    accent: "#3978FF",
  },
  {
    degree: "Formation sur les bases du langage Python",
    school: "CAEB",
    period: "2021",
    location: "Porto-Novo, Bénin",
    description:
      "Formation spécialisée en programmation Python, structures de données et développement d'applications.",
    icon: BookOpen,
    accent: "#36D9FF",
  },
  {
    degree: "Baccalauréat Série D",
    school: "CEG Kraké Plage",
    period: "2018 — 2019",
    location: "Sèmè-Podji, Bénin",
    description:
      "Baccalauréat série scientifique avec spécialisation en sciences exactes et technologies.",
    icon: Braces,
    accent: "#6EA0FF",
  },
];

/* ------------------------------------------------------------------ */
/* Divers                                                              */
/* ------------------------------------------------------------------ */

export const CONTACT_INFO = {
  email: "jobdamien6@gmail.com",
  phone: "+229 01 62 05 68 25",
  phoneIntl: "2290162056825",
  location: "Cotonou, Bénin",
  github: "https://github.com/Damienjob",
  playStore: "https://play.google.com/store/apps/details?id=com.emploiplus.app",
};

export const HERO_KEYWORDS = ["React.js", "Laravel", "Flutter", "Django", "TypeScript", "API REST", "Firebase"];
export const SparkleIcon = Sparkles;
