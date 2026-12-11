/*
 * The CV, in one place. Both outputs read from here:
 *   - cv/build-pdf.cjs → public/assets/Aymen_Jallouli_CV_{EN,FR}.pdf
 *     The designed one-page CV: photo, sidebar, short clickable links. For people.
 *   - Documents/job-hunt/job-hunt/scripts/build_cv.js → the ATS .docx for job forms
 *     Plain single column, no photo, every URL written out. For parsers.
 *
 * Linked names: `{ lead, url, host, text }`. The PDF shows `lead` as a link; the
 * .docx writes "lead (host)" so a parser still sees the address.
 *
 * Rules this content keeps (do not break them when editing):
 *   - Only things that can be shown or asked about in an interview. Client work,
 *     own products, academic projects and concept proposals are each called what they are.
 *     Delivered: ARCADI, Aziz Souai, Mlik'A, Zontes (clients); Persohap, li-fe.ai (job at AI Bonding).
 *   - Persohap's backend is FastAPI, not Django. No Django, Kubernetes or Redis claims.
 *   - No role details about AI Bonding work: no "main developer", commit percentages,
 *     "one of two developers" or service counts (Aymen's rule, 2026-12-11).
 *   - No ESPRIT Innovation Lab internship (removed at Aymen's request, 2026-12-11).
 *   - Certification names are the official badge titles. Never shorten the Cisco one to
 *     "CCNA": that names an exam-based credential Aymen does not hold.
 *   - "Attendance Hashgraph Developer" (Oct 2025) is left out on purpose.
 *   - The PDF must stay ONE page: build-pdf.cjs fails the build if it grows to two.
 */

const LINKS = {
  site: 'https://aymenjallouli.dev',
  linkedin: 'https://www.linkedin.com/in/aymen-jallouli-713534254/',
  github: 'https://github.com/Aymenjallouli',
  persohap: 'https://persohap.com/en',
  life: 'https://li-fe.ai/en',
  arcadi: 'https://arcadibatiment.com',
  aziz: 'https://aziz-souai.vercel.app/',
  pipeluma: 'https://pipeluma.com',
  parkini: 'https://github.com/PiDev-2025/Parkini',
  mlika: 'https://mlika-rental.vercel.app/',
  zontes: 'https://zontes-site.vercel.app/',
};

const CV = {
  en: {
    name: 'Aymen Jallouli',
    title: 'Full Stack Software Engineer',
    location: 'Ariana, Tunisia · UTC+1',
    phone: '+216 29 082 917',
    email: 'aymen.jallouli@esprit.tn',
    links: [
      { label: 'Portfolio', text: 'aymenjallouli.dev', url: LINKS.site },
      { label: 'LinkedIn', text: 'linkedin.com/in/aymen-jallouli-713534254', url: LINKS.linkedin },
      { label: 'GitHub', text: 'github.com/Aymenjallouli', url: LINKS.github },
    ],
    headings: {
      contact: 'Contact',
      summary: 'Profile',
      skills: 'Skills',
      experience: 'Experience',
      projects: 'Projects',
      education: 'Education',
      certifications: 'Certifications',
      languages: 'Languages',
    },
    summary:
      'Full stack software engineer (ESPRIT, 2026), fully remote at AI Bonding GmbH in Berlin since September 2025, ' +
      'building two AI products: Persohap, an AI HR platform, and li-fe.ai, AI life advisers by live video. ' +
      'React and TypeScript, Python (FastAPI) and Node.js, PostgreSQL, Stripe, and AWS with Docker, Terraform and CI/CD.',
    skills: [
      ['Languages', 'TypeScript, JavaScript, Python, Java, SQL'],
      ['Frontend', 'React, Next.js, Vite, Zustand, Tailwind CSS, Angular, Astro, Three.js, GSAP'],
      ['Backend', 'FastAPI, Node.js, Express, Hono, Spring Boot, REST, WebSockets, GraphQL'],
      ['Data', 'PostgreSQL, pgvector, Alembic, MongoDB, MySQL'],
      ['Cloud & DevOps', 'AWS (ECS, Amplify, CloudFront, Cognito, SES, Bedrock), Docker, Terraform, GitHub Actions, Jenkins, SonarQube, Prometheus, Grafana'],
      ['AI & integrations', 'LLMs (Amazon Bedrock), live AI avatars (HeyGen, Anam), speech-to-text, Stripe, OAuth2, JWT'],
      ['Practices', 'Microservices, pytest, Jest, technical SEO, i18n, Git, Scrum'],
    ],
    experience: [
      {
        title: 'Full Stack Software Engineer',
        org: 'AI Bonding GmbH',
        place: 'Berlin, Germany · Remote',
        dates: 'Sep 2025 – Present',
        groups: [
          {
            name: { lead: 'Persohap', url: LINKS.persohap, host: 'persohap.com', text: ' — AI people-management platform' },
            bullets: [
              'AI platform for recruiting, onboarding, learning and performance reviews, with live AI-avatar interviews and coaching.',
              'Full stack work on the React and TypeScript app and the FastAPI services, deployed on AWS with Docker and CI/CD.',
            ],
          },
          {
            name: { lead: 'li-fe.ai', url: LINKS.life, host: 'li-fe.ai', text: ' — AI life advisers by live video · since Nov 2026' },
            bullets: [
              'Consumer app where people talk by live video to AI life advisers who remember earlier sessions.',
              'Full stack work with React, FastAPI, PostgreSQL, Stripe and AWS (Terraform).',
            ],
          },
        ],
      },
      {
        title: 'Freelance Web Developer',
        org: 'Self-employed',
        place: 'Remote',
        dates: '2023 – Present',
        groups: [
          {
            bullets: [
              { lead: 'ARCADI BÂTIMENT', url: LINKS.arcadi, host: 'arcadibatiment.com', text: ': bilingual site for a structural engineering firm near Paris, from quote to launch (Astro, GSAP, MapLibre, local SEO).' },
              { lead: 'Aziz Souai', url: LINKS.aziz, host: 'aziz-souai.vercel.app', text: ': immersive portfolio for a filmmaker in Tunis, with a 3D camera and a wall of films (Three.js, WebGL).' },
              { lead: 'Mlik’A', url: LINKS.mlika, host: 'mlika-rental.vercel.app', text: ': car-rental platform with online booking, an AI concierge and Telegram alerts for the owner (Next.js, TypeScript).' },
              { lead: 'Zontes 368 G Tunisia', url: LINKS.zontes, host: 'zontes-site.vercel.app', text: ': scooter showcase with colour picker, 360° gallery and engine sounds (React, Web Audio API).' },
              'Landing-page concepts pitched to small businesses in France, Belgium and Switzerland.',
            ],
          },
        ],
      },
    ],
    projects: [
      {
        name: { lead: 'Pipeluma', url: LINKS.pipeluma, host: 'pipeluma.com', text: '' },
        tag: 'Own SaaS, private beta',
        dates: '2026',
        text: 'B2B prospecting: finds companies in public sources, verifies each email five ways and drafts the message into Gmail. Next.js, Hono, PostgreSQL, Docker.',
      },
      {
        name: { lead: 'Parkini', url: LINKS.parkini, host: 'github.com/PiDev-2025/Parkini', text: '' },
        tag: 'Academic, team lead',
        dates: '2025',
        text: 'Smart parking with live booking (MERN, Mapbox, WebSockets, Stripe), Python plate recognition at 92% accuracy, CI/CD with Jenkins, SonarQube and Docker.',
      },
      {
        name: { lead: 'Restaurant ordering', text: '' },
        tag: 'Academic, team of 5',
        dates: '2025',
        text: 'Spring Boot microservices behind an API Gateway with Eureka and OAuth2, Angular frontend, Docker.',
      },
    ],
    education: {
      degree: 'Engineering Degree, Software Engineering',
      school: 'ESPRIT, Ariana, Tunisia',
      dates: '2021 – 2026 · Graduated July 2026',
      bullets: [
        'TWIN specialisation (Web and Internet Technologies).',
        'Final-year project at AI Bonding GmbH on Persohap (Jan – Jul 2026).',
      ],
    },
    certifications: [
      ['AWS Academy Graduate – Cloud Foundations', 'Amazon Web Services', 'Nov 2025'],
      ['Graph Developer – Professional', 'Apollo GraphQL', 'May 2025'],
      ['CCNA: Switching, Routing, and Wireless Essentials', 'Cisco', 'Jul 2024'],
    ],
    languages: [
      ['Arabic', 'Native'],
      ['English', 'Professional (B2)'],
      ['French', 'Professional (B2)'],
    ],
  },

  fr: {
    name: 'Aymen Jallouli',
    title: 'Ingénieur Logiciel Full Stack',
    location: 'Ariana, Tunisie · UTC+1',
    phone: '+216 29 082 917',
    email: 'aymen.jallouli@esprit.tn',
    links: [
      { label: 'Portfolio', text: 'aymenjallouli.dev', url: `${LINKS.site}/fr` },
      { label: 'LinkedIn', text: 'linkedin.com/in/aymen-jallouli-713534254', url: LINKS.linkedin },
      { label: 'GitHub', text: 'github.com/Aymenjallouli', url: LINKS.github },
    ],
    headings: {
      contact: 'Contact',
      summary: 'Profil',
      skills: 'Compétences',
      experience: 'Expérience',
      projects: 'Projets',
      education: 'Formation',
      certifications: 'Certifications',
      languages: 'Langues',
    },
    summary:
      'Ingénieur logiciel full stack (ESPRIT, 2026), en télétravail chez AI Bonding GmbH (Berlin) depuis septembre 2025, ' +
      'sur deux produits IA : Persohap, une plateforme RH IA, et li-fe.ai, des conseillers de vie IA en vidéo. ' +
      'React et TypeScript, Python (FastAPI) et Node.js, PostgreSQL, Stripe, et AWS avec Docker, Terraform et CI/CD.',
    skills: [
      ['Langages', 'TypeScript, JavaScript, Python, Java, SQL'],
      ['Frontend', 'React, Next.js, Vite, Zustand, Tailwind CSS, Angular, Astro, Three.js, GSAP'],
      ['Backend', 'FastAPI, Node.js, Express, Hono, Spring Boot, REST, WebSockets, GraphQL'],
      ['Données', 'PostgreSQL, pgvector, Alembic, MongoDB, MySQL'],
      ['Cloud et DevOps', 'AWS (ECS, Amplify, CloudFront, Cognito, SES, Bedrock), Docker, Terraform, GitHub Actions, Jenkins, SonarQube, Prometheus, Grafana'],
      ['IA et intégrations', 'LLM (Amazon Bedrock), avatars IA en direct (HeyGen, Anam), reconnaissance vocale, Stripe, OAuth2, JWT'],
      ['Pratiques', 'Microservices, pytest, Jest, SEO technique, i18n, Git, Scrum'],
    ],
    experience: [
      {
        title: 'Ingénieur Logiciel Full Stack',
        org: 'AI Bonding GmbH',
        place: 'Berlin, Allemagne · Télétravail',
        dates: 'Sept. 2025 – Aujourd’hui',
        groups: [
          {
            name: { lead: 'Persohap', url: LINKS.persohap, host: 'persohap.com', text: ' — plateforme IA de gestion des collaborateurs' },
            bullets: [
              'Plateforme IA pour le recrutement, l’onboarding, la formation et les évaluations, avec entretiens et coaching par avatar IA en direct.',
              'Développement full stack sur l’application React et TypeScript et les services FastAPI, déployés sur AWS avec Docker et CI/CD.',
            ],
          },
          {
            name: { lead: 'li-fe.ai', url: LINKS.life, host: 'li-fe.ai', text: ' — conseillers de vie IA en vidéo · depuis nov. 2026' },
            bullets: [
              'Application grand public : on parle en vidéo, en direct, à des conseillers de vie IA qui se souviennent des séances.',
              'Développement full stack avec React, FastAPI, PostgreSQL, Stripe et AWS (Terraform).',
            ],
          },
        ],
      },
      {
        title: 'Développeur Web Freelance',
        org: 'Indépendant',
        place: 'Télétravail',
        dates: '2023 – Aujourd’hui',
        groups: [
          {
            bullets: [
              { lead: 'ARCADI BÂTIMENT', url: LINKS.arcadi, host: 'arcadibatiment.com', text: ' : site bilingue d’un bureau d’études structure en Île-de-France, du devis à la mise en ligne (Astro, GSAP, MapLibre, SEO local).' },
              { lead: 'Aziz Souai', url: LINKS.aziz, host: 'aziz-souai.vercel.app', text: ' : portfolio immersif d’un réalisateur à Tunis, avec appareil photo 3D et mur de films (Three.js, WebGL).' },
              { lead: 'Mlik’A', url: LINKS.mlika, host: 'mlika-rental.vercel.app', text: ' : plateforme de location de voitures avec réservation en ligne, concierge IA et alertes Telegram pour le loueur (Next.js, TypeScript).' },
              { lead: 'Zontes 368 G Tunisie', url: LINKS.zontes, host: 'zontes-site.vercel.app', text: ' : vitrine du scooter avec choix de couleur, galerie 360° et sons moteur (React, Web Audio API).' },
              'Concepts de landing pages proposés à des commerces en France, en Belgique et en Suisse.',
            ],
          },
        ],
      },
    ],
    projects: [
      {
        name: { lead: 'Pipeluma', url: LINKS.pipeluma, host: 'pipeluma.com', text: '' },
        tag: 'Mon SaaS, bêta privée',
        dates: '2026',
        text: 'Prospection B2B : trouve des entreprises dans des sources publiques, vérifie chaque e-mail par cinq contrôles et rédige le message dans Gmail. Next.js, Hono, PostgreSQL, Docker.',
      },
      {
        name: { lead: 'Parkini', url: LINKS.parkini, host: 'github.com/PiDev-2025/Parkini', text: '' },
        tag: 'Académique, chef d’équipe',
        dates: '2025',
        text: 'Stationnement intelligent en temps réel (MERN, Mapbox, WebSockets, Stripe), reconnaissance de plaques en Python à 92 %, CI/CD Jenkins, SonarQube et Docker.',
      },
      {
        name: { lead: 'Commande restaurant', text: '' },
        tag: 'Académique, équipe de 5',
        dates: '2025',
        text: 'Microservices Spring Boot derrière une API Gateway avec Eureka et OAuth2, frontend Angular, Docker.',
      },
    ],
    education: {
      degree: 'Diplôme d’ingénieur, génie logiciel',
      school: 'ESPRIT, Ariana, Tunisie',
      dates: '2021 – 2026 · Diplômé en juillet 2026',
      bullets: [
        'Spécialité TWIN (Technologies du Web et de l’Internet).',
        'Projet de fin d’études chez AI Bonding GmbH sur Persohap (janv. – juil. 2026).',
      ],
    },
    certifications: [
      ['AWS Academy Graduate – Cloud Foundations', 'Amazon Web Services', 'Nov. 2025'],
      ['Graph Developer – Professional', 'Apollo GraphQL', 'Mai 2025'],
      ['CCNA: Switching, Routing, and Wireless Essentials', 'Cisco', 'Juil. 2024'],
    ],
    languages: [
      ['Arabe', 'Langue maternelle'],
      ['Anglais', 'Professionnel (B2)'],
      ['Français', 'Professionnel (B2)'],
    ],
  },
};

module.exports = { CV, LINKS };
