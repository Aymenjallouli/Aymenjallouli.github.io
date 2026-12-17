/**
 * Copy and data for the redesigned (default, "pro") home page.
 *
 * Every fact here is one Aymen can be asked about in an interview, and it says
 * the same thing as the CV (cv/cv-data.cjs) and the project list
 * (lib/projects.js). Keep it that way when editing:
 *   - Delivered work = ARCADI, Aziz Souai, Mlik'A, Zontes (clients) and
 *     Persohap, li-fe.ai (his job at Persohap GmbH). Pipeluma is his own
 *     product in open beta; Parkini is an ESPRIT team project.
 *   - Persohap's backend is FastAPI. No Django, Kubernetes or Redis.
 *   - No prices: services are quoted per project (see SHOW_PRICES in pricing.js).
 *
 * Strings with *stars* render the starred words in the serif italic accent.
 */

export const CV_PDF = {
  en: '/assets/Aymen_Jallouli_CV_EN.pdf',
  fr: '/assets/Aymen_Jallouli_CV_FR.pdf',
};

export const SOCIAL = {
  github: 'https://github.com/Aymenjallouli',
  linkedin: 'https://www.linkedin.com/in/aymen-jallouli-713534254/',
  email: 'aymen.jallouli@esprit.tn',
  phone: '+216 29 082 917',
  tel: '+21629082917',
};

/* ---------------------------------------------------------------- nav */
export const NAV = [
  { id: 'about', en: 'About', fr: 'Profil' },
  { id: 'experience', en: 'Experience', fr: 'Parcours' },
  { id: 'stack', en: 'Stack', fr: 'Stack' },
  { id: 'projects', en: 'Work', fr: 'Projets' },
  { id: 'process', en: 'Process', fr: 'Méthode' },
  { id: 'services', en: 'Services', fr: 'Services' },
];

/* ---------------------------------------------------------------- copy */
export const COPY = {
  en: {
    nav: { talk: "Let's talk", menu: 'Menu', close: 'Close', home: 'Aymen Jallouli, back to top' },
    hero: {
      folio: ['Portfolio', 'Edition 2026'],
      place: 'Ariana, Tunisia · UTC+1',
      status: 'Working at Persohap GmbH, Berlin · hybrid',
      kicker: 'Full Stack AI Engineer',
      statement: 'I engineer *AI products* and the web platforms around them, from the interface to the cloud.',
      desc:
        'I build AI products with a team in Berlin, and websites for clients in France and Tunisia.',
      ctaWork: 'Selected work',
      ctaCv: 'Download CV',
      ctaTalk: 'Start a project',
      fig: 'Fig. 01 — Aymen Jallouli',
      traceTitle: 'persohap · live AI interview',
      traceDone: 'session live',
    },
    proof: {
      label: 'In numbers',
      items: [
        { n: '3+', k: 'years building for the web', d: 'Freelance since 2023, AI products since 2024.' },
        { n: 'DELIVERED', k: 'projects delivered', d: '4 client sites and 2 AI products, all live.' },
        { n: '2', k: 'AI products in production', d: 'Persohap and li-fe.ai, with the team in Berlin.' },
        { n: '3', k: 'certifications', d: 'AWS, Apollo GraphQL and Cisco.' },
      ],
    },
    about: {
      index: 'About',
      title: 'An engineer who ships the *whole* product.',
      body: [
        'I’m Aymen, a full stack engineer based in Ariana, Tunisia. I bring AI into real products with a team in Berlin.',
        'I like building a product end to end: the interface, the API behind it, the data and the cloud it runs on. I also build websites for small businesses and my own SaaS, Pipeluma.',
      ],
      facts: [
        ['Based in', 'Ariana, Tunisia · UTC+1'],
        ['Degree', 'Software engineering, ESPRIT · 2026'],
        ['Languages', 'Arabic, English, French, German (A1)'],
        ['Open to', 'Relocation, eligible for a work visa'],
      ],
      principles: [
        ['End to end', 'From the React screen to the FastAPI service and the Terraform that deploys it.'],
        ['Production first', 'Dev, staging and production on AWS, with Docker and CI/CD from the start.'],
        ['Clear and async', 'Written plans, short updates, and code that the next person can read.'],
      ],
    },
    xp: {
      index: 'Experience',
      title: 'Where the work *happened*.',
      certs: 'Certifications',
      tech: 'Stack',
    },
    eco: {
      index: 'Stack',
      title: 'The engineering *ecosystem*.',
      intro:
        'Five layers, from the screen to the cloud. Select a technology to see what it does in my work and where I have used it, or pick a project to light up its stack.',
      lens: 'Show the stack of',
      all: 'Everything',
      usedIn: 'Used in',
      stage: 'Stage',
      related: 'Works with',
      toolkit: 'In my toolkit; not tied to a project on this site.',
      hint: 'Select a technology',
      view: 'View the project',
      layerCount: (n) => `${n} tools`,
    },
    work: {
      index: 'Selected work',
      title: 'Products and sites, *shipped*.',
      intro: 'Each project says what it is: client work, my job at Persohap, my own product, or an academic project.',
      stack: 'Stack',
      live: 'Visit live site',
      study: 'Case study',
      more: 'More projects',
      all: 'All projects',
      private: 'Code not public',
    },
    process: {
      index: 'Process',
      title: 'How I *work*.',
      steps: [
        ['Understand', 'We pin down the goal, the users and the constraints. You get a written scope with milestones before any code.'],
        ['Design', 'Interface and architecture are planned together, so what looks right is also simple to build and run.'],
        ['Build', 'Small, reviewed increments on a staging site you can open at any time, with feedback at each step.'],
        ['Ship & support', 'Deployment with CI/CD, monitoring and a clean handover, then a care plan if you want one.'],
      ],
    },
    svc: {
      index: 'Services',
      title: 'What I can *build* for you.',
      intro: 'Every project is quoted on its own needs. Pick a service, tick the options that matter, and send me the request in one click.',
      includes: 'Includes',
      timeline: 'Typical timeline',
      price: 'Price',
      quote: 'Custom quote',
      request: 'Request a quote',
      builder: 'Build a custom request',
      others: 'More about each service',
      otherPages: 'Other services',
      builderNote: 'Not sure which fits? The quote builder covers every service and option.',
    },
    contact: {
      index: 'Contact',
      title: 'Have an ambitious idea? *Let’s engineer it.*',
      intro: 'Tell me about the product, the deadline and what success looks like. I reply with questions or a plan.',
      direct: 'Direct',
      email: 'Email',
      whatsapp: 'WhatsApp',
      phone: 'Phone',
      elsewhere: 'Elsewhere',
      cv: 'CV',
      cvEn: 'English (PDF)',
      cvFr: 'French (PDF)',
      availability: 'Open to new projects · UTC+1',
      form: {
        name: 'Name',
        email: 'Email',
        subject: 'Subject',
        message: 'Message',
        namePh: 'Your name',
        emailPh: 'you@company.com',
        subjectPh: 'A web app, a website, a question…',
        messagePh: 'What are you building, and by when?',
        send: 'Send message',
        sent: 'Your email app should open with the message ready. If it did not, write to me directly at the address above.',
      },
    },
    footer: {
      line: 'Full stack AI engineer. AI products, web platforms, cloud.',
      sections: 'Sections',
      links: 'Links',
      cv: 'CV',
      comic: 'There is also a comic-book edition of this site.',
      comicBtn: 'Open it',
      rights: 'All rights reserved.',
      top: 'Back to top',
    },
  },

  fr: {
    nav: { talk: 'Discutons', menu: 'Menu', close: 'Fermer', home: 'Aymen Jallouli, retour en haut' },
    hero: {
      folio: ['Portfolio', 'Édition 2026'],
      place: 'Ariana, Tunisie · UTC+1',
      status: 'En poste chez Persohap GmbH, Berlin · hybride',
      kicker: 'Ingénieur IA Full Stack',
      statement: 'Je conçois des *produits IA* et les plateformes web qui les portent, de l’interface au cloud.',
      desc:
        'Je construis des produits IA avec une équipe à Berlin, et des sites pour des clients en France et en Tunisie.',
      ctaWork: 'Projets choisis',
      ctaCv: 'Télécharger le CV',
      ctaTalk: 'Lancer un projet',
      fig: 'Fig. 01 — Aymen Jallouli',
      traceTitle: 'persohap · entretien IA en direct',
      traceDone: 'session en ligne',
    },
    proof: {
      label: 'En chiffres',
      items: [
        { n: '3+', k: 'ans à construire pour le web', d: 'Freelance depuis 2023, produits IA depuis 2024.' },
        { n: 'DELIVERED', k: 'projets livrés', d: '4 sites clients et 2 produits IA, tous en ligne.' },
        { n: '2', k: 'produits IA en production', d: 'Persohap et li-fe.ai, avec l’équipe de Berlin.' },
        { n: '3', k: 'certifications', d: 'AWS, Apollo GraphQL et Cisco.' },
      ],
    },
    about: {
      index: 'Profil',
      title: 'Un ingénieur qui livre le produit *entier*.',
      body: [
        'Je suis Aymen, ingénieur full stack basé à Ariana, en Tunisie. J’intègre l’IA dans de vrais produits avec une équipe à Berlin.',
        'J’aime construire un produit de bout en bout : l’interface, l’API derrière, les données et le cloud qui le fait tourner. Je crée aussi des sites pour des petites entreprises et mon propre SaaS, Pipeluma.',
      ],
      facts: [
        ['Basé à', 'Ariana, Tunisie · UTC+1'],
        ['Diplôme', 'Génie logiciel, ESPRIT · 2026'],
        ['Langues', 'Arabe, anglais, français, allemand (A1)'],
        ['Ouvert à', 'La relocalisation, éligible à un visa de travail'],
      ],
      principles: [
        ['De bout en bout', 'De l’écran React au service FastAPI et au Terraform qui le déploie.'],
        ['La production d’abord', 'Dev, staging et production sur AWS, avec Docker et CI/CD dès le départ.'],
        ['Clair et asynchrone', 'Des plans écrits, des points courts et un code que la personne suivante peut lire.'],
      ],
    },
    xp: {
      index: 'Parcours',
      title: 'Là où le travail *s’est fait*.',
      certs: 'Certifications',
      tech: 'Stack',
    },
    eco: {
      index: 'Stack',
      title: 'L’écosystème *technique*.',
      intro:
        'Cinq couches, de l’écran au cloud. Choisissez une technologie pour voir son rôle dans mon travail et où je l’ai utilisée, ou choisissez un projet pour allumer sa stack.',
      lens: 'Afficher la stack de',
      all: 'Tout',
      usedIn: 'Utilisé dans',
      stage: 'Étape',
      related: 'Fonctionne avec',
      toolkit: 'Dans ma boîte à outils ; pas lié à un projet de ce site.',
      hint: 'Choisissez une technologie',
      view: 'Voir le projet',
      layerCount: (n) => `${n} outils`,
    },
    work: {
      index: 'Projets choisis',
      title: 'Des produits et des sites, *livrés*.',
      intro: 'Chaque projet dit ce qu’il est : travail client, mon poste chez Persohap, mon propre produit ou projet académique.',
      stack: 'Stack',
      live: 'Voir le site',
      study: 'Étude de cas',
      more: 'Autres projets',
      all: 'Tous les projets',
      private: 'Code non public',
    },
    process: {
      index: 'Méthode',
      title: 'Comment je *travaille*.',
      steps: [
        ['Comprendre', 'On fixe l’objectif, les utilisateurs et les contraintes. Vous recevez un cadrage écrit avec des étapes avant toute ligne de code.'],
        ['Concevoir', 'Interface et architecture sont pensées ensemble : ce qui est beau reste simple à construire et à faire tourner.'],
        ['Construire', 'Par petites étapes relues, sur un site de staging que vous pouvez ouvrir à tout moment, avec vos retours à chaque étape.'],
        ['Livrer & suivre', 'Mise en production avec CI/CD, supervision et passation propre, puis un contrat de maintenance si vous le souhaitez.'],
      ],
    },
    svc: {
      index: 'Services',
      title: 'Ce que je peux *construire* pour vous.',
      intro: 'Chaque projet est chiffré selon ses besoins. Choisissez un service, cochez les options utiles et envoyez-moi la demande en un clic.',
      includes: 'Inclus',
      timeline: 'Délai habituel',
      price: 'Prix',
      quote: 'Sur devis',
      request: 'Demander un devis',
      builder: 'Composer une demande sur mesure',
      others: 'En savoir plus sur chaque service',
      otherPages: 'Autres services',
      builderNote: 'Vous hésitez ? Le configurateur couvre tous les services et toutes les options.',
    },
    contact: {
      index: 'Contact',
      title: 'Une idée ambitieuse ? *Construisons-la.*',
      intro: 'Parlez-moi du produit, de l’échéance et de ce qui ferait un succès. Je reviens vers vous avec des questions ou un plan.',
      direct: 'Direct',
      email: 'Email',
      whatsapp: 'WhatsApp',
      phone: 'Téléphone',
      elsewhere: 'Ailleurs',
      cv: 'CV',
      cvEn: 'Anglais (PDF)',
      cvFr: 'Français (PDF)',
      availability: 'Disponible pour de nouveaux projets · UTC+1',
      form: {
        name: 'Nom',
        email: 'Email',
        subject: 'Sujet',
        message: 'Message',
        namePh: 'Votre nom',
        emailPh: 'vous@entreprise.com',
        subjectPh: 'Une app web, un site, une question…',
        messagePh: 'Que construisez-vous, et pour quand ?',
        send: 'Envoyer le message',
        sent: 'Votre messagerie devrait s’ouvrir avec le message prêt. Sinon, écrivez-moi directement à l’adresse ci-dessus.',
      },
    },
    footer: {
      line: 'Ingénieur IA full stack. Produits IA, plateformes web, cloud.',
      sections: 'Sections',
      links: 'Liens',
      cv: 'CV',
      comic: 'Ce site existe aussi en édition bande dessinée.',
      comicBtn: 'L’ouvrir',
      rights: 'Tous droits réservés.',
      top: 'Retour en haut',
    },
  },
};

/* ---------------------------------------------------------------- hero trace
   The request path of one Persohap live interview, layer by layer. Labels
   only — no invented timings. */
export const TRACE = [
  { k: 'edge', v: 'Amplify · CloudFront' },
  { k: 'auth', v: 'Amazon Cognito' },
  { k: 'ui', v: 'React · TypeScript' },
  { k: 'voice', v: 'Amazon Transcribe' },
  { k: 'avatar', v: 'Live AI avatar' },
  { k: 'api', v: 'FastAPI services' },
  { k: 'run', v: 'Docker on AWS ECS' },
];

/* ---------------------------------------------------------------- experience */
export const EXPERIENCE = [
  {
    org: 'Persohap GmbH',
    role: {
      en: 'Full Stack Software Engineer, AI Integration',
      fr: 'Ingénieur Logiciel Full Stack, intégration IA',
    },
    place: { en: 'Berlin, Germany · Hybrid', fr: 'Berlin, Allemagne · Hybride' },
    dates: { en: 'Oct 2026 — Present', fr: 'Oct. 2026 — Aujourd’hui' },
    current: true,
    groups: [
      {
        name: 'li-fe.ai',
        slug: 'li-fe-ai',
        sub: { en: 'AI life advisers by live video', fr: 'Conseillers de vie IA en vidéo' },
        tech: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'pgvector', 'Claude on Bedrock', 'Stripe', 'Terraform'],
      },
    ],
  },
  {
    org: 'Persohap GmbH',
    role: {
      en: 'Full Stack Software Engineer, AI Integration',
      fr: 'Ingénieur Logiciel Full Stack, intégration IA',
    },
    place: { en: 'Berlin, Germany · Hybrid', fr: 'Berlin, Allemagne · Hybride' },
    dates: { en: 'Sep 2025 — Present', fr: 'Sept. 2025 — Aujourd’hui' },
    current: true,
    groups: [
      {
        name: 'Persohap',
        slug: 'persohap',
        sub: { en: 'AI people-management platform', fr: 'Plateforme IA de gestion des collaborateurs' },
        tech: ['React', 'TypeScript', 'Next.js', 'FastAPI', 'Claude on Bedrock', 'AWS', 'Docker'],
      },
    ],
  },
  {
    org: 'AI Bonding GmbH',
    role: { en: 'Junior Full Stack Engineer', fr: 'Ingénieur Full Stack Junior' },
    place: { en: 'Remote', fr: 'Télétravail' },
    dates: { en: 'Nov 2024 — Sep 2025', fr: 'Nov. 2024 — Sept. 2025' },
    groups: [
      {
        bullets: {
          en: ['Full stack work on the company’s AI platform with the Berlin team, in Agile sprints.'],
          fr: ['Développement full stack sur la plateforme IA, avec l’équipe de Berlin, en sprints Agile.'],
        },
        tech: ['React', 'TypeScript', 'Python', 'FastAPI', 'Docker', 'AWS Amplify'],
      },
    ],
  },
  {
    org: { en: 'Freelance', fr: 'Freelance' },
    role: { en: 'Web Developer', fr: 'Développeur web' },
    place: { en: 'Remote · clients in France and Tunisia', fr: 'À distance · clients en France et en Tunisie' },
    dates: { en: '2023 — Present', fr: '2023 — Aujourd’hui' },
    groups: [
      {
        bullets: {
          en: [
            ['ARCADI BÂTIMENT', 'arcadi-batiment', 'bilingual site for a structural engineering firm near Paris, from quote to launch.'],
            ['Aziz Souai', 'aziz-souai-filmmaker-photographe', 'immersive portfolio for a filmmaker in Tunis, with a 3D camera and a wall of films.'],
            ['Mlik’A', 'mlika-location-de-voitures', 'car-rental platform with online booking, an AI concierge and Telegram alerts for the owner.'],
            ['Zontes 368 G Tunisia', 'zontes-368-g-tunisie', 'scooter showcase with a colour picker, a 360° gallery and engine sounds.'],
          ],
          fr: [
            ['ARCADI BÂTIMENT', 'arcadi-batiment', 'site bilingue pour un bureau d’études structure près de Paris, du devis à la mise en ligne.'],
            ['Aziz Souai', 'aziz-souai-filmmaker-photographe', 'portfolio immersif pour un réalisateur à Tunis, avec un appareil photo 3D et un mur de films.'],
            ['Mlik’A', 'mlika-location-de-voitures', 'plateforme de location de voitures avec réservation en ligne, concierge IA et alertes Telegram.'],
            ['Zontes 368 G Tunisie', 'zontes-368-g-tunisie', 'vitrine de scooter avec sélecteur de couleurs, galerie 360° et sons moteur.'],
          ],
        },
        note: {
          en: 'Also: landing-page concepts pitched to small businesses in France, Belgium and Switzerland, shown on the site as concepts.',
          fr: 'Aussi : des concepts de landing pages proposés à des petites entreprises en France, en Belgique et en Suisse, présentés comme concepts sur le site.',
        },
        tech: ['Astro', 'Next.js', 'Three.js', 'GSAP', 'TypeScript'],
      },
    ],
  },
  {
    org: 'ESPRIT',
    role: { en: 'Engineering degree, Software Engineering', fr: 'Diplôme d’ingénieur, génie logiciel' },
    place: { en: 'Ariana, Tunisia', fr: 'Ariana, Tunisie' },
    dates: { en: '2021 — 2026', fr: '2021 — 2026' },
    groups: [
      {
        bullets: {
          en: [
            'Grade: Very Good (17.5/20).',
            'TWIN specialisation (Web and Internet Technologies).',
            'Final-year project on Persohap (Jan – Jul 2026).',
            'Led Parkini, a smart-parking platform built by a student team, as team lead.',
          ],
          fr: [
            'Mention Très bien (17,5/20).',
            'Spécialité TWIN (Technologies du Web et de l’Internet).',
            'Projet de fin d’études sur Persohap (janv. – juil. 2026).',
            'Chef d’équipe de Parkini, une plateforme de stationnement intelligent réalisée en équipe.',
          ],
        },
      },
    ],
  },
];

export const CERTS = [
  { name: 'AWS Academy Graduate – Cloud Foundations', by: 'Amazon Web Services', date: { en: 'Nov 2025', fr: 'nov. 2025' }, url: 'https://www.credly.com/badges/a60d6053-c563-46bb-a295-48e6178580f1' },
  { name: 'Graph Developer – Professional', by: 'Apollo GraphQL', date: { en: 'May 2025', fr: 'mai 2025' }, url: 'https://www.apollographql.com/tutorials/certifications/fddde2d9-0ad5-4c9c-9d01-61290d94cd6a' },
  { name: 'CCNA: Switching, Routing, and Wireless Essentials', by: 'Cisco', date: { en: 'Jul 2024', fr: 'juil. 2024' }, url: 'https://www.credly.com/badges/e9512e36-bdf0-43f9-b8ce-c3aa5f7969df' },
];

/* ---------------------------------------------------------------- ecosystem
   Five layers, top (what people see) to bottom (where it runs). A node's
   `p` lists the projects on this site that really use it; nodes without one
   are skills from the CV that are not tied to a project shown here. */
export const LAYERS = [
  {
    id: 'interface',
    n: '01',
    name: { en: 'Interface', fr: 'Interface' },
    stage: { en: 'Design & build', fr: 'Concevoir & construire' },
    role: { en: 'What people see and touch', fr: 'Ce que l’on voit et touche' },
  },
  {
    id: 'services',
    n: '02',
    name: { en: 'Services & APIs', fr: 'Services & API' },
    stage: { en: 'Build & integrate', fr: 'Construire & intégrer' },
    role: { en: 'Business logic behind the screen', fr: 'La logique métier derrière l’écran' },
  },
  {
    id: 'ai',
    n: '03',
    name: { en: 'AI & integrations', fr: 'IA & intégrations' },
    stage: { en: 'Integrate', fr: 'Intégrer' },
    role: { en: 'Models, avatars, voice, payments', fr: 'Modèles, avatars, voix, paiements' },
  },
  {
    id: 'data',
    n: '04',
    name: { en: 'Data', fr: 'Données' },
    stage: { en: 'Model & store', fr: 'Modéliser & stocker' },
    role: { en: 'Where the state lives', fr: 'Là où vit l’état' },
  },
  {
    id: 'cloud',
    n: '05',
    name: { en: 'Cloud & delivery', fr: 'Cloud & livraison' },
    stage: { en: 'Ship & operate', fr: 'Livrer & exploiter' },
    role: { en: 'How it is deployed and watched', fr: 'Comment c’est déployé et surveillé' },
  },
];

const P = {
  persohap: 'persohap',
  life: 'li-fe-ai',
  pipeluma: 'pipeluma',
  arcadi: 'arcadi-batiment',
  aziz: 'aziz-souai-filmmaker-photographe',
  mlika: 'mlika-location-de-voitures',
  zontes: 'zontes-368-g-tunisie',
  parkini: 'parkini',
};

export const NODES = [
  /* interface */
  { id: 'react', l: 'interface', name: 'React', p: [P.persohap, P.life, P.zontes, P.parkini], w: ['ts', 'fastapi', 'node'],
    d: { en: 'My main UI library.', fr: 'Ma bibliothèque UI principale.' } },
  { id: 'ts', l: 'interface', name: 'TypeScript', p: [P.persohap, P.life, P.arcadi, P.mlika, P.zontes], w: ['react', 'next', 'hono'],
    d: { en: 'Typed front ends, so large apps stay safe to change.', fr: 'Des fronts typés, pour que les grosses apps restent sûres à modifier.' } },
  { id: 'next', l: 'interface', name: 'Next.js', p: [P.life, P.pipeluma, P.mlika, P.persohap], w: ['react', 'ts', 'hono'],
    d: { en: 'Marketing sites and product front ends that need SEO and speed.', fr: 'Sites marketing et fronts produit qui ont besoin de SEO et de vitesse.' } },
  { id: 'astro', l: 'interface', name: 'Astro', p: [P.arcadi], w: ['gsap', 'ts'],
    d: { en: 'Fast, content-first sites; ARCADI BÂTIMENT is built on it.', fr: 'Sites rapides centrés sur le contenu ; ARCADI BÂTIMENT est construit avec.' } },
  { id: 'three', l: 'interface', name: 'Three.js', p: [P.aziz], w: ['gsap'],
    d: { en: '3D in the browser: the camera and wall of films on Aziz Souai’s site.', fr: '3D dans le navigateur : l’appareil photo et le mur de films du site d’Aziz Souai.' } },
  { id: 'gsap', l: 'interface', name: 'GSAP', p: [P.arcadi], w: ['astro', 'three'],
    d: { en: 'Motion and page transitions that stay smooth.', fr: 'Animations et transitions de pages qui restent fluides.' } },
  { id: 'tailwind', l: 'interface', name: 'Tailwind CSS', p: [P.mlika, P.parkini], w: ['react', 'next'],
    d: { en: 'Utility CSS for product UIs built quickly.', fr: 'CSS utilitaire pour des interfaces produit construites vite.' } },
  { id: 'angular', l: 'interface', name: 'Angular', p: [], w: ['spring'],
    d: { en: 'Used for an ESPRIT microservices project with Spring Boot.', fr: 'Utilisé pour un projet ESPRIT en microservices avec Spring Boot.' } },

  /* services */
  { id: 'fastapi', l: 'services', name: 'FastAPI', p: [P.persohap, P.life], w: ['postgres', 'bedrock', 'transcribe', 'ecs'],
    d: { en: 'Python APIs and services.', fr: 'API et services en Python.' } },
  { id: 'node', l: 'services', name: 'Node.js', p: [P.parkini], w: ['mongo', 'ws', 'react'],
    d: { en: 'JavaScript backends; Parkini’s API runs on Node and Express.', fr: 'Backends JavaScript ; l’API de Parkini tourne sur Node et Express.' } },
  { id: 'hono', l: 'services', name: 'Hono', p: [P.pipeluma], w: ['postgres', 'next', 'docker'],
    d: { en: 'A light, typed API layer; the Pipeluma backend.', fr: 'Une couche API légère et typée ; le backend de Pipeluma.' } },
  { id: 'ws', l: 'services', name: 'WebSockets', p: [P.parkini], w: ['node'],
    d: { en: 'Live updates, like free parking spots changing in real time.', fr: 'Mises à jour en direct, comme les places libres en temps réel.' } },
  { id: 'spring', l: 'services', name: 'Spring Boot', p: [], w: ['angular', 'docker'],
    d: { en: 'Java microservices behind an API gateway (ESPRIT team project).', fr: 'Microservices Java derrière une API gateway (projet d’équipe ESPRIT).' } },
  { id: 'graphql', l: 'services', name: 'GraphQL', p: [], w: ['node'],
    d: { en: 'Apollo Graph Developer – Professional certified (2025).', fr: 'Certifié Apollo Graph Developer – Professional (2025).' } },

  /* ai & integrations */
  { id: 'bedrock', l: 'ai', name: 'Claude · Bedrock', p: [P.life, P.persohap], w: ['fastapi', 'avatars'],
    d: { en: 'LLM integration: Claude on Amazon Bedrock.', fr: 'Intégration LLM : Claude sur Amazon Bedrock.' } },
  { id: 'rag', l: 'ai', name: 'RAG · AI agents', p: [], w: ['bedrock', 'pgvector'],
    d: { en: 'Answers grounded in your own data, and agents that act on them.', fr: 'Des réponses appuyées sur vos données, et des agents qui agissent.' } },
  { id: 'avatars', l: 'ai', name: 'Live AI avatars', p: [P.persohap, P.life], w: ['bedrock', 'transcribe', 'react'],
    d: { en: 'Real-time video avatars people can talk to.', fr: 'Des avatars vidéo en temps réel avec qui parler.' } },
  { id: 'transcribe', l: 'ai', name: 'Amazon Transcribe', p: [P.persohap], w: ['avatars', 'fastapi'],
    d: { en: 'Speech to text.', fr: 'Reconnaissance vocale.' } },
  { id: 'stripe', l: 'ai', name: 'Stripe', p: [P.life, P.parkini], w: ['fastapi', 'postgres'],
    d: { en: 'Payments and subscriptions.', fr: 'Paiements et abonnements.' } },
  { id: 'cognito', l: 'ai', name: 'Cognito · OAuth2', p: [P.persohap, P.life], w: ['react', 'fastapi'],
    d: { en: 'Sign-in and accounts.', fr: 'Connexion et comptes.' } },

  /* data */
  { id: 'postgres', l: 'data', name: 'PostgreSQL', p: [P.life, P.pipeluma], w: ['fastapi', 'hono', 'pgvector'],
    d: { en: 'My default database for products.', fr: 'Ma base de données par défaut pour les produits.' } },
  { id: 'pgvector', l: 'data', name: 'pgvector', p: [P.life], w: ['postgres', 'bedrock'],
    d: { en: 'Vector search inside Postgres.', fr: 'Recherche vectorielle dans Postgres.' } },
  { id: 'mongo', l: 'data', name: 'MongoDB', p: [P.parkini], w: ['node'],
    d: { en: 'Document store for the Parkini MERN stack.', fr: 'Base documentaire de la stack MERN de Parkini.' } },
  { id: 'mysql', l: 'data', name: 'MySQL', p: [], w: ['spring'],
    d: { en: 'Relational database from coursework.', fr: 'Base relationnelle utilisée en cours.' } },

  /* cloud & delivery */
  { id: 'aws', l: 'cloud', name: 'AWS', p: [P.persohap, P.life], w: ['ecs', 'terraform', 'cognito'],
    d: { en: 'My main cloud. AWS Academy certified.', fr: 'Mon cloud principal. Certifié AWS Academy.' } },
  { id: 'ecs', l: 'cloud', name: 'ECS · Amplify', p: [P.persohap], w: ['docker', 'fastapi', 'aws'],
    d: { en: 'Containers and front-end hosting on AWS.', fr: 'Conteneurs et hébergement des fronts sur AWS.' } },
  { id: 'docker', l: 'cloud', name: 'Docker', p: [P.persohap, P.pipeluma, P.parkini], w: ['ecs', 'ci'],
    d: { en: 'Every service in a container, the same from laptop to production.', fr: 'Chaque service en conteneur, identique du poste à la production.' } },
  { id: 'terraform', l: 'cloud', name: 'Terraform', p: [P.life], w: ['aws'],
    d: { en: 'Infrastructure as code on AWS.', fr: 'Infrastructure as code sur AWS.' } },
  { id: 'ci', l: 'cloud', name: 'CI/CD', p: [P.persohap, P.parkini], w: ['docker', 'sonar'],
    d: { en: 'Pipelines to dev, staging and production (GitHub Actions, Jenkins).', fr: 'Pipelines vers dev, staging et production (GitHub Actions, Jenkins).' } },
  { id: 'sonar', l: 'cloud', name: 'SonarQube', p: [P.parkini], w: ['ci'],
    d: { en: 'Code-quality gates in the Parkini pipeline.', fr: 'Contrôles de qualité du code dans le pipeline de Parkini.' } },
  { id: 'grafana', l: 'cloud', name: 'Prometheus · Grafana', p: [], w: ['docker'],
    d: { en: 'Metrics and monitoring dashboards.', fr: 'Métriques et tableaux de supervision.' } },
];

/** Projects offered in the ecosystem's "show the stack of" lens. */
export const LENSES = [P.persohap, P.life, P.pipeluma, P.arcadi, P.aziz, P.parkini];

/* ---------------------------------------------------------------- work
   The large editorial case studies. Everything else is in the compact list. */
export const STORIES = [
  {
    slug: P.pipeluma,
    name: 'Pipeluma',
    img: '/assets/pipeluma-site.webp',
    year: '2026',
    where: { en: 'Founder', fr: 'Fondateur' },
    lede: {
      en: 'My own SaaS, and my latest project: it finds companies with a reason to buy from you.',
      fr: 'Mon propre SaaS et mon projet le plus récent : il trouve des entreprises qui ont une raison d’acheter chez vous.',
    },
    points: {
      en: ['Companies with a recent, dated reason to buy', 'The person who decides, with a checked email address', 'A first email you read, change and send from your Gmail'],
      fr: ['Des entreprises avec une raison d’acheter récente et datée', 'La personne qui décide, avec une adresse e-mail vérifiée', 'Un premier e-mail à relire, modifier et envoyer depuis votre Gmail'],
    },
  },
  {
    slug: P.life,
    name: 'li-fe.ai',
    img: '/assets/life-ai.webp',
    year: '2026',
    where: { en: 'Berlin · hybrid', fr: 'Berlin · hybride' },
    lede: {
      en: 'Talk by live video to an AI life adviser who remembers your earlier sessions.',
      fr: 'Parler en vidéo, en direct, à un conseiller de vie IA qui se souvient des séances précédentes.',
    },
    points: {
      en: ['Live video conversations with AI advisers', 'Advisers that remember earlier sessions', 'Subscriptions and credits'],
      fr: ['Conversations vidéo en direct avec des conseillers IA', 'Des conseillers qui se souviennent des séances', 'Abonnements et crédits'],
    },
  },
  {
    slug: P.persohap,
    name: 'Persohap',
    img: '/assets/Persohap.png',
    year: '2025 —',
    where: { en: 'Berlin · hybrid', fr: 'Berlin · hybride' },
    lede: {
      en: 'An AI people-management platform: recruiting, onboarding, learning and reviews on one employee record.',
      fr: 'Une plateforme IA de gestion des collaborateurs : recrutement, onboarding, formation et évaluations sur un seul dossier.',
    },
    points: {
      en: ['Interviews run by a lifelike AI avatar', 'Onboarding, learning and performance reviews', 'One record for every employee'],
      fr: ['Entretiens menés par un avatar IA réaliste', 'Onboarding, formation et évaluations', 'Un seul dossier par collaborateur'],
    },
  },
  {
    slug: P.arcadi,
    name: 'ARCADI BÂTIMENT',
    img: '/assets/arcadi-batiment.webp',
    year: null,
    where: { en: 'Antony, Île-de-France', fr: 'Antony, Île-de-France' },
    lede: {
      en: 'A bilingual site for a structural engineering firm near Paris, taken from quote to launch.',
      fr: 'Un site bilingue pour un bureau d’études structure près de Paris, du devis à la mise en ligne.',
    },
    points: {
      en: ['Bilingual, in French and English', 'Video hero and smooth page transitions', 'Interactive map and local SEO'],
      fr: ['Bilingue, en français et en anglais', 'Hero vidéo et transitions de pages fluides', 'Carte interactive et SEO local'],
    },
  },
  {
    slug: P.aziz,
    name: 'Aziz Souai',
    img: '/assets/aziz-souai.webp',
    year: null,
    where: { en: 'Tunis', fr: 'Tunis' },
    lede: {
      en: 'An immersive portfolio for a filmmaker and photographer.',
      fr: 'Un portfolio immersif pour un réalisateur et photographe.',
    },
    points: {
      en: ['A 3D camera in the hero', 'A 3D wall of films', 'Full-screen photo series'],
      fr: ['Un appareil photo 3D dans le hero', 'Un mur de films en 3D', 'Séries photo plein écran'],
    },
  },
];
