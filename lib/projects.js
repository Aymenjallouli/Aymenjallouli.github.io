/**
 * Every project carries both language variants of its description so a card can
 * switch instantly with the FR/EN toggle, plus the metadata the per-project
 * pages need.
 *
 * `slug` is a permanent URL key — it is what /projets/<slug> and
 * /en/projects/<slug> resolve against, so changing one breaks a live URL and
 * loses whatever ranking it had. Add new entries freely; never rewrite a slug.
 * When a project is retired, add its slug to RETIRED_SLUGS in next.config.mjs
 * so the old URL 301s to the index instead of 404ing.
 *
 * `city` is what makes the long-tail geo queries work ("site vitrine Gabès",
 * "développeur Sousse") — leave it null for projects with no local angle.
 *
 * Order matters: the home page shows the first four, so the strongest client
 * work goes first.
 *
 * `kind` says what each project IS, and every card shows it, so nothing on the
 * site passes a proposal or a school project off as client work:
 *   client   — delivered to a client (Arcadi, Aziz Souai, Mlik'A, Zontes).
 *   work     — built in my job at Persohap GmbH (Persohap, li-fe.ai).
 *   product  — my own product (Pipeluma).
 *   academic — an ESPRIT team project.
 *   personal — built on my own, with no client.
 *   concept  — a design made on spec for a business that did not commission it.
 * Keep it in step with the CV (cv/cv-data.cjs), which tells the same story.
 *
 * `wip`     — a product still being built, e.g. in beta (shown as "Beta").
 * `concept` — must be set together with kind: 'concept'; it drives the
 *             "this is not a client" note on the project page.
 * `priv`    — the code is not public (shown on the links row).
 * `shots`   — extra screenshots: a path, or { src, w, h, en, fr } for one with a
 *             caption. `shotsNote` adds a line under them.
 * `promo`   — an "ask me for a code" block on the project page (Pipeluma).
 */
export const PROJECTS = [
  {
    slug: 'arcadi-batiment',
    kind: 'client',
    t: 'ARCADI BÂTIMENT — Île-de-France',
    feat: true,
    priv: true,
    img: '/assets/arcadi-batiment.webp',
    shots: ['/assets/arcadi-expertises.webp', '/assets/arcadi-realisations.webp'],
    city: 'Antony',
    cats: ['Sites Vitrines', 'Frontend', 'UX/UI'],
    tech: ['Astro', 'TypeScript', 'GSAP', 'Lenis', 'MapLibre'],
    live: 'https://arcadibatiment.com',
    fr:
      "Site vitrine bilingue (FR/EN) pour ARCADI BÂTIMENT, bureau d'études structure basé à Antony (Île-de-France) : hero vidéo plein écran, transitions de pages fluides, animations GSAP, carte interactive, présentation des cinq domaines d'expertise et SEO local soigné.",
    en:
      'Bilingual (FR/EN) showcase site for ARCADI BÂTIMENT, a structural engineering firm in Antony, Île-de-France: full-screen video hero, smooth page transitions, GSAP motion, an interactive map, its five areas of expertise and careful local SEO.',
  },
  {
    slug: 'li-fe-ai',
    kind: 'work',
    t: 'li-fe.ai — AI life advisers by video',
    feat: true,
    priv: true,
    img: '/assets/life-ai.webp',
    shots: ['/assets/life-ai-hero.webp'],
    city: null,
    cats: ['Full Stack', 'IA', 'Devops'],
    tech: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Stripe', 'AWS', 'Terraform', 'Next.js'],
    live: 'https://li-fe.ai/en',
    fr:
      "Produit grand public de Persohap GmbH (Berlin) : on parle en vidéo, en direct, à Lisa ou Felix, deux conseillers de vie IA qui se souviennent des séances précédentes. Application web, panneau d'administration et landing page, avec abonnements et crédits.",
    en:
      'A consumer product of Persohap GmbH (Berlin): people talk by live video to Lisa or Felix, two AI life advisers who remember earlier sessions. Web app, admin panel and landing page, with subscriptions and credits.',
  },
  {
    slug: 'persohap',
    kind: 'work',
    t: 'Persohap',
    priv: true,
    img: '/assets/Persohap.png',
    shots: ['/assets/persohap-learning.webp', '/assets/persohap-performance.webp'],
    city: null,
    cats: ['Full Stack', 'IA'],
    tech: ['React', 'TypeScript', 'FastAPI', 'Next.js', 'AWS', 'AI avatars'],
    live: 'https://persohap.com/en',
    fr:
      "Système de gestion des personnes propulsé par l'IA (AI-PMS), basé à Berlin, qui couvre tout le cycle de vie du collaborateur sur un seul dossier : présélection des candidats selon vos critères et premier entretien mené par un avatar IA réaliste avec grille d'évaluation, onboarding automatisé, leçons courtes présentées par des humains IA avec quiz, évaluations de performance sur des critères connus à l'avance, et coaching IA privé pour s'entraîner aux conversations difficiles.",
    en:
      'AI People Management System (AI-PMS) from Berlin covering the whole employee lifecycle on one employee record: applicants screened against your criteria and a first interview run by a lifelike AI avatar that returns an evidence-backed scorecard, automated onboarding, short lessons presented by AI humans with quizzes, performance reviews on criteria everyone sees in advance, and a private AI coach for practising difficult conversations.',
  },
  {
    slug: 'aziz-souai-filmmaker-photographe',
    kind: 'client',
    t: 'Aziz Souai — Filmmaker & Photographer',
    feat: true,
    priv: true,
    img: '/assets/aziz-souai.webp',
    shots: ['/assets/aziz-souai-index.webp', '/assets/aziz-souai-work.webp'],
    city: 'Tunis',
    cats: ['Sites Vitrines', 'Frontend', 'UX/UI'],
    tech: ['Three.js', 'JavaScript', 'WebGL', 'CSS'],
    live: 'https://aziz-souai.vercel.app/',
    fr:
      "Portfolio immersif pour Aziz Souai, réalisateur et photographe en Tunisie : appareil photo 3D en Three.js dans le hero, mur de films en 3D, showreel, films lus directement sur la page, séries photo plein écran et index filtrable de 15 projets (mode, automobile, nightlife, publicité).",
    en:
      'Immersive portfolio for Aziz Souai, a filmmaker and photographer in Tunisia: a 3D Three.js camera in the hero, a 3D wall of films, a showreel, films that play right on the page, full-screen photo series and a filterable index of 15 projects (fashion, automotive, nightlife, commercials).',
  },
  {
    slug: 'pipeluma',
    kind: 'product',
    t: 'Pipeluma — B2B Prospecting SaaS',
    feat: true,
    wip: true,
    img: '/assets/pipeluma-site.webp',
    // The app screens are real captures; the companies and people in them were
    // swapped for invented ones first, because the originals are real prospects.
    shots: [
      {
        src: '/assets/pipeluma-find-leads.webp',
        w: 1112,
        h: 695,
        en: 'Find leads: companies that fit the offer, each with a dated reason to write and the person who decides.',
        fr: "Trouver des leads : les entreprises qui correspondent à l'offre, chacune avec une raison datée d'écrire et la personne qui décide.",
      },
      {
        src: '/assets/pipeluma-outreach.webp',
        w: 1112,
        h: 695,
        en: 'Outreach: the first email, the fact it cites and how the address was confirmed. Nothing leaves until you press Send.',
        fr: "Prise de contact : le premier e-mail, le fait qu'il cite et comment l'adresse a été confirmée. Rien ne part sans votre clic sur Envoyer.",
      },
      {
        src: '/assets/pipeluma-sources.webp',
        w: 1600,
        h: 1000,
        en: 'The public sources Pipeluma reads, country by country.',
        fr: 'Les sources publiques que lit Pipeluma, pays par pays.',
      },
    ],
    shotsNote: {
      en: 'Find leads and Outreach are real screens from the app. The companies, people and addresses in them are invented, to protect real contacts.',
      fr: "« Find leads » et « Outreach » sont de vrais écrans de l'application. Les entreprises, les personnes et les adresses y sont inventées, pour protéger les vrais contacts.",
    },
    city: null,
    cats: ['Full Stack', 'IA', 'Devops'],
    tech: ['Next.js', 'Hono', 'PostgreSQL', 'Docker', 'AI'],
    live: 'https://pipeluma.com',
    linkedin: 'https://www.linkedin.com/company/pipeluma',
    // The code itself stays off the site: people ask for it. Remove this block
    // when the offer ends (17 March 2027).
    promo: {
      en: {
        cta: 'Get a free promo code',
        title: 'Try Pipeluma free, with a promo code',
        text: 'Write to me, say what you sell and to whom, and I will send you a code for 300 free contacts. No card needed. The offer runs until 17 March 2027.',
        whatsapp: 'Ask on WhatsApp',
        email: 'Ask by email',
        subject: 'Pipeluma promo code',
        msg: 'Hi Aymen, I would like a promo code to try Pipeluma for free. I sell: … to: …',
      },
      fr: {
        cta: 'Obtenir un code promo gratuit',
        title: 'Essayez Pipeluma gratuitement, avec un code promo',
        text: "Écrivez-moi, dites-moi ce que vous vendez et à qui, et je vous envoie un code pour 300 contacts gratuits. Sans carte bancaire. Offre valable jusqu'au 17 mars 2027.",
        whatsapp: 'Demander sur WhatsApp',
        email: 'Demander par e-mail',
        subject: 'Code promo Pipeluma',
        msg: "Bonjour Aymen, j'aimerais un code promo pour essayer Pipeluma gratuitement. Je vends : … à : …",
      },
    },
    fr:
      "Le SaaS de prospection B2B que j'ai fondé et que je développe. Vous décrivez ce que vous vendez, avec vos mots. Pipeluma trouve des entreprises qui ont une raison récente d'acheter (une offre d'emploi, un nouveau bureau, un marché public remporté), nomme la personne qui décide, vérifie son adresse e-mail et rédige un premier message pour elle seule. Vous le relisez, vous le modifiez et vous l'envoyez depuis votre propre Gmail. Les données viennent des registres officiels, des offres d'emploi publiques et des sites des entreprises, jamais de listes achetées. Pour les freelances, les agences et les petites équipes.",
    en:
      "The B2B prospecting SaaS I founded and build. You describe what you sell, in your own words. Pipeluma finds companies with a recent reason to buy (a job ad, a new office, a public contract they won), names the person who decides, checks their email address and drafts a first message for that one person. You read it, change it and send it from your own Gmail. The data comes from official registers, public job ads and company websites, never from bought lists. Made for freelancers, agencies and small teams.",
  },
  {
    slug: 'mlika-location-de-voitures',
    kind: 'client',
    t: "Mlik'A — Location de Voitures",
    feat: true,
    img: '/assets/Rentcar.png',
    city: null,
    cats: ['Full Stack', 'IA'],
    tech: ['Next.js', 'TypeScript', 'TailwindCSS', 'AI'],
    gh: 'https://github.com/Aymenjallouli/MlikRentCar',
    live: 'https://mlika-rental.vercel.app/',
    fr:
      "Plateforme premium de location de voitures (Next.js 14 + IA). Réservation en moins de 2 minutes, concierge IA, notifications Telegram en temps réel pour les propriétaires et tableau de bord d'administration responsive.",
    en:
      'Premium car-rental platform (Next.js 14 + AI). Booking in under 2 minutes, AI concierge, real-time Telegram notifications for owners and a responsive admin dashboard.',
  },
  {
    slug: 'zontes-368-g-tunisie',
    kind: 'client',
    t: 'Zontes 368 G — Tunisie',
    feat: true,
    img: '/assets/Zontes.png',
    city: 'Tunisie',
    cats: ['Frontend', 'UX/UI'],
    tech: ['React', 'TypeScript', 'Vite', 'CSS'],
    gh: 'https://github.com/Aymenjallouli/Zontes368G_Tunisie',
    live: 'https://zontes-site.vercel.app/',
    fr:
      'Site vitrine immersif pour le scooter Zontes 368 G en Tunisie : sélecteur de couleurs dynamique, galerie 360°, effets sonores moteur (Web Audio API) et optimisation SEO avancée.',
    en:
      'Immersive showcase site for the Zontes 368 G scooter in Tunisia: dynamic color selector, 360° gallery, engine sound effects (Web Audio API) and advanced SEO.',
  },
  {
    slug: 'parkini',
    kind: 'academic',
    t: 'Parkini',
    feat: true,
    img: '/assets/Parkini.png',
    city: null,
    cats: ['Full Stack', 'Devops'],
    tech: ['React', 'Node.js', 'MongoDB', 'TailwindCSS', 'Python'],
    gh: 'https://github.com/PiDev-2025/Parkini',
    live: 'https://front-end-front-office.vercel.app',
    fr:
      "Projet académique ESPRIT, que j'ai mené en chef d'équipe : plateforme de stationnement intelligent avec réservation de places en temps réel, paiement intégré, tableaux de bord et architecture full-stack conteneurisée avec pipeline CI/CD.",
    en:
      'ESPRIT academic project that I led as team lead: a smart parking platform with real-time spot booking, integrated payments, dashboards and a containerized full-stack architecture with a CI/CD pipeline.',
  },
  {
    slug: 'giro-d-italia-street-food-nivelles',
    kind: 'concept',
    t: "Giro d'Italia Street Food — Nivelles",
    concept: true,
    img: '/assets/concept-giro-nivelles.webp',
    city: 'Nivelles',
    cats: ['Sites Vitrines', 'Frontend', 'UX/UI'],
    tech: ['HTML', 'CSS', 'JavaScript', 'SEO'],
    live: 'https://giro-d-italia-street-food-nivelles.vercel.app',
    fr:
      "Site concept pour un food truck italien sur la Grand Place de Nivelles (Belgique) : direction artistique typographique rouge et noir, carte (arrosticini, puccia, pinsa, spritz), horaires du soir, avis Google et demande de privatisation.",
    en:
      "Concept site for an Italian food truck on the Grand Place of Nivelles, Belgium: bold red-and-black typographic art direction, the menu (arrosticini, puccia, pinsa, spritz), evening hours, Google reviews and a private-hire request.",
  },
  {
    slug: 'sandy-kohlmayer-photographe-versailles',
    kind: 'concept',
    t: 'Sandy Kohlmayer, photographe — Versailles',
    concept: true,
    img: '/assets/concept-sandy-versailles.webp',
    city: 'Versailles',
    cats: ['Sites Vitrines', 'Frontend', 'UX/UI'],
    tech: ['HTML', 'CSS', 'JavaScript', 'SEO'],
    live: 'https://sandy-kohlmayer-photographe-versail.vercel.app',
    fr:
      "Site concept pour une photographe de mariage et de portrait à Versailles (France) : univers sombre et éditorial, promesse « un seul mariage par jour », galerie, prestations et prise de contact.",
    en:
      "Concept site for a wedding and portrait photographer in Versailles, France: a dark, editorial look built around her \"one wedding a day\" promise, with gallery, packages and contact.",
  },
  {
    slug: 'atelier-dk-coiffure-geneve',
    kind: 'concept',
    t: 'Atelier DK, coiffeur coloriste — Genève',
    concept: true,
    img: '/assets/concept-atelier-dk-geneve.webp',
    city: 'Genève',
    cats: ['Sites Vitrines', 'Frontend', 'UX/UI'],
    tech: ['HTML', 'CSS', 'JavaScript', 'SEO'],
    live: 'https://coiffure-geneve-atelier-dk-coiffeur.vercel.app',
    fr:
      "Site concept pour un coiffeur coloriste face au lac à Genève (Suisse) : coupe, couleur, balayage et visagisme, horaires 7j/7 et prise de rendez-vous, dans un style éditorial clair.",
    en:
      "Concept site for a hair colourist facing the lake in Geneva, Switzerland: cuts, colour, balayage and face-shape styling, open 7 days, appointment booking, in a light editorial style.",
  },
];

export const getProject = (slug) => PROJECTS.find((p) => p.slug === slug);

/** Projects actually delivered (to a client, or in my job). The hero and the
 *  stats count these, so the number can never run ahead of the portfolio. */
export const DELIVERED_COUNT = PROJECTS.filter((p) => p.kind === 'client' || p.kind === 'work').length;
