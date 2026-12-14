/*
 * The CV, in one place. Both outputs read from here:
 *   - cv/build-pdf.cjs → public/assets/Aymen_Jallouli_CV_{EN,FR}.pdf
 *     The designed one-page CV: photo, sidebar, contact addresses written out. For people.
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
 *   - Persohap's backend is FastAPI, not Django. No Django or Kubernetes claims.
 *     Every `stack` line was checked against the repos' dependencies (2026-12-14).
 *   - Persohap GmbH is the legal entity behind both persohap.com and li-fe.ai (see their
 *     Impressum). It is the same company as AI Bonding GmbH.
 *   - No role details about AI Bonding work: no "main developer", commit percentages,
 *     "one of two developers" or service counts (Aymen's rule, 2026-12-11).
 *   - No ESPRIT Innovation Lab internship (removed at Aymen's request, 2026-12-11).
 *   - Certification names are the official badge titles. Never shorten the Cisco one to
 *     "CCNA": that names an exam-based credential Aymen does not hold.
 *   - "Attendance Hashgraph Developer" (Oct 2025) is left out on purpose.
 *   - Anything still unknown is `null`, never guessed: it is left off the CV and the
 *     build lists it. Today: nothing is missing.
 *   - The profile is a short introduction, not a tech list. No skill scores, and
 *     WhatsApp is the only phone line (Aymen, 2026-12-14).
 *   - `keySkills` is the short list the PDF shows (one skill per line); `skills` is the
 *     full list, for the ATS .docx only. Keep every key skill in the full list too.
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
  whatsapp: 'https://wa.me/21629082917',
  awsBadge: 'https://www.credly.com/badges/a60d6053-c563-46bb-a295-48e6178580f1',
  apolloCert: 'https://www.apollographql.com/tutorials/certifications/fddde2d9-0ad5-4c9c-9d01-61290d94cd6a',
  ciscoCert: 'https://www.credly.com/badges/e9512e36-bdf0-43f9-b8ce-c3aa5f7969df',
  hesterberg: 'https://www.linkedin.com/in/martin-hesterberg-ai-bonding-ceo/',
  lopez: 'https://www.linkedin.com/in/carmen-lopez-9a2411134/',
};

/* Facts shared by both languages. null = not known yet, so not shown. */
const GRADE = { en: 'Grade: Very Good (17.5/20)', fr: 'Mention Très bien (17,5/20)' };

const CV = {
  en: {
    name: 'Aymen Jallouli',
    title: 'Full Stack AI Engineer',
    location: 'Ariana, Tunisia · UTC+1',
    availability: 'Open to relocation · Eligible for a work visa',
    phone: '+216 29 082 917',
    email: 'aymen.jallouli@esprit.tn',
    whatsapp: LINKS.whatsapp,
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
      references: 'References',
      stack: 'Stack',
    },
    summary:
      'I am a full stack engineer focused on bringing AI into real products. I graduated from ESPRIT in 2026 and work ' +
      'with a product team in Berlin, taking ideas from a first sketch to something people can use.',
    keySkills: [
      ['AI integration', ['LLM integration (Claude, Bedrock)', 'RAG, vector search (pgvector)', 'AI agents', 'Live AI avatars (HeyGen, Anam)', 'Prompt design, speech-to-text']],
      ['Languages', ['TypeScript', 'Python', 'JavaScript', 'Java']],
      ['Frontend', ['React', 'Next.js', 'Tailwind CSS', 'Angular']],
      ['Backend', ['FastAPI', 'Node.js', 'Spring Boot', 'WebSockets']],
      ['Data', ['PostgreSQL', 'MongoDB', 'Redis', 'MySQL']],
      ['Cloud & DevOps', ['AWS', 'Docker', 'Terraform', 'GitHub Actions']],
      ['Ways of working', ['Agile, Scrum', 'Trello', 'Sprint planning', 'Git']],
    ],
    skills: [
      ['AI integration', 'LLM integration (Claude on Amazon Bedrock), RAG, AI agents, prompt design, embeddings and vector search (pgvector), live AI avatars (HeyGen, Anam), speech-to-text'],
      ['Languages', 'TypeScript, JavaScript, Python, Java, SQL'],
      ['Frontend', 'React, Next.js, Vite, Zustand, Tailwind CSS, Angular, Astro, Three.js, GSAP'],
      ['Backend', 'FastAPI, Node.js, Express, Hono, Spring Boot, REST, WebSockets, GraphQL, Stripe, OAuth2, JWT'],
      ['Data', 'PostgreSQL, pgvector, Redis, Alembic, MongoDB, MySQL'],
      ['Cloud & DevOps', 'AWS (ECS, Amplify, CloudFront, Cognito, SES, Bedrock), Docker, Terraform, GitHub Actions, Jenkins, SonarQube, Prometheus, Grafana'],
      ['Agile & practices', 'Agile, Scrum, sprint planning and reviews, Trello, Git, microservices, pytest, Jest, Vitest, SEO, i18n'],
    ],
    experience: [
      {
        title: 'Senior Full Stack Software Engineer, AI Integration',
        product: { lead: 'li-fe.ai', url: LINKS.life, host: 'li-fe.ai' },
        org: 'Persohap GmbH',
        place: 'Berlin, Germany · Hybrid',
        dates: 'Oct 2026 – Present',
        bullets: [
          'Consumer app where people talk by live video to AI life advisers who remember earlier sessions.',
          'Full stack and AI integration work, in Scrum sprints tracked in Trello.',
        ],
        stack: 'TypeScript, Python, SQL, React, Zustand, Tailwind CSS, FastAPI, WebSockets, PostgreSQL, pgvector, Claude on Amazon Bedrock, HeyGen, Anam, Stripe, AWS, Cognito, Terraform, Docker, pytest, Vitest',
      },
      {
        title: 'Full Stack Software Engineer, AI Integration',
        product: { lead: 'Persohap', url: LINKS.persohap, host: 'persohap.com' },
        org: 'Persohap GmbH',
        place: 'Berlin, Germany · Hybrid',
        dates: 'Sep 2025 – Present',
        bullets: [
          'AI platform for recruiting, onboarding, learning and performance reviews, with live AI-avatar interviews and coaching.',
          'Full stack work on microservices, from backlog to production in two-week Scrum sprints.',
        ],
        stack: 'TypeScript, Python, SQL, React, Next.js, Tailwind CSS, FastAPI, WebSockets, PostgreSQL, Redis, Claude on Amazon Bedrock, HeyGen, Anam, Stripe, AWS, Docker, Terraform, GitHub Actions, SonarQube, pytest',
      },
      {
        title: 'Junior Full Stack Engineer',
        org: 'AI Bonding GmbH',
        place: 'Remote',
        dates: 'Nov 2024 – Sep 2025',
        bullets: ['Full stack work on the company’s AI platform with the Berlin team, in Agile sprints.'],
        stack: 'TypeScript, Python, React, Vite, Tailwind CSS, FastAPI, REST, Docker, AWS Amplify, Git, Trello',
      },
      {
        title: 'Freelance Web Developer',
        org: 'Self-employed',
        place: 'Remote',
        dates: '2023 – Present',
        bullets: [
          { lead: 'ARCADI BÂTIMENT', url: LINKS.arcadi, host: 'arcadibatiment.com', text: ': bilingual site for a structural engineering firm near Paris, quote to launch.' },
          { lead: 'Aziz Souai', url: LINKS.aziz, host: 'aziz-souai.vercel.app', text: ': immersive portfolio for a filmmaker in Tunis, with a 3D camera and a wall of films.' },
          { lead: 'Mlik’A', url: LINKS.mlika, host: 'mlika-rental.vercel.app', text: ': car rental with online booking, an AI concierge and Telegram alerts for the owner.' },
          { lead: 'Zontes 368 G Tunisia', url: LINKS.zontes, host: 'zontes-site.vercel.app', text: ': scooter showcase with 360° gallery and engine sounds.' },
          'Landing-page concepts pitched to small businesses in France, Belgium and Switzerland.',
        ],
        stack: 'TypeScript, JavaScript, React, Next.js, Astro, Three.js, WebGL, GSAP, MapLibre, Web Audio API, local SEO',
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
        text: 'Spring Boot microservices behind an API Gateway with Eureka and OAuth2, Angular, Docker.',
      },
    ],
    education: {
      degree: 'Engineering Degree, Software Engineering',
      school: 'ESPRIT, Ariana, Tunisia',
      dates: '2021 – 2026',
      grade: GRADE.en,
      bullets: [
        'TWIN specialisation (Web and Internet Technologies).',
        'Final-year project on Persohap (Jan – Jul 2026).',
      ],
    },
    certifications: [
      ['AWS Academy Graduate – Cloud Foundations', 'Amazon Web Services', 'Nov 2025', LINKS.awsBadge],
      ['Graph Developer – Professional', 'Apollo GraphQL', 'May 2025', LINKS.apolloCert],
      ['CCNA: Switching, Routing, and Wireless Essentials', 'Cisco', 'Jul 2024', LINKS.ciscoCert],
    ],
    languages: [
      ['Arabic', 'Native'],
      ['English', 'Advanced (C1)'],
      ['French', 'Professional (B2)'],
      ['German', 'Beginner (A1)'],
    ],
    references: [
      { name: 'Martin Hesterberg', title: 'CEO, Persohap', url: LINKS.hesterberg },
      { name: 'Carmen Lopez', title: 'Head of HR, Europastry · Co-founder of AI Bonding (2025 – 2026)', url: LINKS.lopez },
    ],
  },

  fr: {
    name: 'Aymen Jallouli',
    title: 'Ingénieur IA Full Stack',
    location: 'Ariana, Tunisie · UTC+1',
    availability: 'Ouvert à la relocalisation · Éligible à un visa de travail',
    phone: '+216 29 082 917',
    email: 'aymen.jallouli@esprit.tn',
    whatsapp: LINKS.whatsapp,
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
      references: 'Références',
      stack: 'Stack',
    },
    summary:
      'Je suis ingénieur full stack, spécialisé dans l’intégration de l’IA dans de vrais produits. Diplômé d’ESPRIT en 2026, ' +
      'je travaille avec une équipe produit à Berlin, de la première idée jusqu’à l’outil que les gens utilisent.',
    keySkills: [
      ['Intégration IA', ['Intégration LLM (Claude, Bedrock)', 'RAG, recherche vectorielle', 'Agents IA', 'Avatars IA (HeyGen, Anam)', 'Prompts, reconnaissance vocale']],
      ['Langages', ['TypeScript', 'Python', 'JavaScript', 'Java']],
      ['Frontend', ['React', 'Next.js', 'Tailwind CSS', 'Angular']],
      ['Backend', ['FastAPI', 'Node.js', 'Spring Boot', 'WebSockets']],
      ['Données', ['PostgreSQL', 'MongoDB', 'Redis', 'MySQL']],
      ['Cloud et DevOps', ['AWS', 'Docker', 'Terraform', 'GitHub Actions']],
      ['Méthodes', ['Agile, Scrum', 'Trello', 'Revues de sprint', 'Git']],
    ],
    skills: [
      ['Intégration IA', 'Intégration LLM (Claude sur Amazon Bedrock), RAG, agents IA, conception de prompts, embeddings et recherche vectorielle (pgvector), avatars IA en direct (HeyGen, Anam), reconnaissance vocale'],
      ['Langages', 'TypeScript, JavaScript, Python, Java, SQL'],
      ['Frontend', 'React, Next.js, Vite, Zustand, Tailwind CSS, Angular, Astro, Three.js, GSAP'],
      ['Backend', 'FastAPI, Node.js, Express, Hono, Spring Boot, REST, WebSockets, GraphQL, Stripe, OAuth2, JWT'],
      ['Données', 'PostgreSQL, pgvector, Redis, Alembic, MongoDB, MySQL'],
      ['Cloud et DevOps', 'AWS (ECS, Amplify, CloudFront, Cognito, SES, Bedrock), Docker, Terraform, GitHub Actions, Jenkins, SonarQube, Prometheus, Grafana'],
      ['Agile et pratiques', 'Agile, Scrum, planification et revues de sprint, Trello, Git, microservices, pytest, Jest, Vitest, SEO, i18n'],
    ],
    experience: [
      {
        title: 'Ingénieur Logiciel Full Stack Senior, intégration IA',
        product: { lead: 'li-fe.ai', url: LINKS.life, host: 'li-fe.ai' },
        org: 'Persohap GmbH',
        place: 'Berlin, Allemagne · Hybride',
        dates: 'Oct. 2026 – Aujourd’hui',
        bullets: [
          'Application grand public : on parle en direct, en vidéo, à des conseillers de vie IA dotés de mémoire.',
          'Développement full stack et intégration IA, en sprints Scrum suivis dans Trello.',
        ],
        stack: 'TypeScript, Python, SQL, React, Zustand, Tailwind CSS, FastAPI, WebSockets, PostgreSQL, pgvector, Claude sur Amazon Bedrock, HeyGen, Anam, Stripe, AWS, Cognito, Terraform, Docker, pytest, Vitest',
      },
      {
        title: 'Ingénieur Logiciel Full Stack, intégration IA',
        product: { lead: 'Persohap', url: LINKS.persohap, host: 'persohap.com' },
        org: 'Persohap GmbH',
        place: 'Berlin, Allemagne · Hybride',
        dates: 'Sept. 2025 – Aujourd’hui',
        bullets: [
          'Plateforme IA pour le recrutement, l’onboarding, la formation et les évaluations, avec entretiens et coaching par avatar IA.',
          'Développement full stack en microservices, du backlog à la production, en sprints Scrum.',
        ],
        stack: 'TypeScript, Python, SQL, React, Next.js, Tailwind CSS, FastAPI, WebSockets, PostgreSQL, Redis, Claude sur Amazon Bedrock, HeyGen, Anam, Stripe, AWS, Docker, Terraform, GitHub Actions, SonarQube, pytest',
      },
      {
        title: 'Ingénieur Full Stack Junior',
        org: 'AI Bonding GmbH',
        place: 'Télétravail',
        dates: 'Nov. 2024 – Sept. 2025',
        bullets: ['Développement full stack sur la plateforme IA, avec l’équipe de Berlin, en sprints Agile.'],
        stack: 'TypeScript, Python, React, Vite, Tailwind CSS, FastAPI, REST, Docker, AWS Amplify, Git, Trello',
      },
      {
        title: 'Développeur Web Freelance',
        org: 'Indépendant',
        place: 'Télétravail',
        dates: '2023 – Aujourd’hui',
        bullets: [
          { lead: 'ARCADI BÂTIMENT', url: LINKS.arcadi, host: 'arcadibatiment.com', text: ' : site bilingue d’un bureau d’études structure en Île-de-France, de A à Z.' },
          { lead: 'Aziz Souai', url: LINKS.aziz, host: 'aziz-souai.vercel.app', text: ' : portfolio immersif d’un réalisateur à Tunis, avec appareil photo 3D et mur de films.' },
          { lead: 'Mlik’A', url: LINKS.mlika, host: 'mlika-rental.vercel.app', text: ' : location de voitures avec réservation en ligne, concierge IA et alertes Telegram.' },
          { lead: 'Zontes 368 G Tunisie', url: LINKS.zontes, host: 'zontes-site.vercel.app', text: ' : vitrine du scooter avec galerie 360° et sons moteur.' },
          'Concepts de landing pages proposés à des commerces en France, en Belgique et en Suisse.',
        ],
        stack: 'TypeScript, JavaScript, React, Next.js, Astro, Three.js, WebGL, GSAP, MapLibre, Web Audio API, SEO local',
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
        text: 'Microservices Spring Boot derrière une API Gateway, avec Eureka, OAuth2, Angular et Docker.',
      },
    ],
    education: {
      degree: 'Diplôme d’ingénieur, génie logiciel',
      school: 'ESPRIT, Ariana, Tunisie',
      dates: '2021 – 2026',
      grade: GRADE.fr,
      bullets: [
        'Spécialité TWIN (Technologies du Web et de l’Internet).',
        'Projet de fin d’études sur Persohap (janv. – juil. 2026).',
      ],
    },
    certifications: [
      ['AWS Academy Graduate – Cloud Foundations', 'Amazon Web Services', 'Nov. 2025', LINKS.awsBadge],
      ['Graph Developer – Professional', 'Apollo GraphQL', 'Mai 2025', LINKS.apolloCert],
      ['CCNA: Switching, Routing, and Wireless Essentials', 'Cisco', 'Juil. 2024', LINKS.ciscoCert],
    ],
    languages: [
      ['Arabe', 'Langue maternelle'],
      ['Anglais', 'Avancé (C1)'],
      ['Français', 'Professionnel (B2)'],
      ['Allemand', 'Débutant (A1)'],
    ],
    references: [
      { name: 'Martin Hesterberg', title: 'CEO, Persohap', url: LINKS.hesterberg },
      { name: 'Carmen Lopez', title: 'Head of HR, Europastry · Cofondation d’AI Bonding (2025 – 2026)', url: LINKS.lopez },
    ],
  },
};

/** What is still missing, so a build can say so instead of shipping a silent gap. */
const MISSING = [
  !GRADE.en && 'graduation grade (GRADE)',
].filter(Boolean);

module.exports = { CV, LINKS, MISSING };
