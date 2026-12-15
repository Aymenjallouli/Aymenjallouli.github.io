import { SERVICE_LINKS, servicePath } from './service-links';

/**
 * Service pages: one page per thing people actually search for, in EN and FR.
 *
 * Every statement has to be true of work shown on this site (see projects.js);
 * timelines come from pricing.js and no price is printed until SHOW_PRICES is
 * on. `work` lists project slugs used as proof, `quote` the service the quote
 * builder opens on.
 */
const PAGES = [
  {
    id: 'ai',
    quote: 'webapp',
    work: ['li-fe-ai', 'persohap', 'mlika-location-de-voitures'],
    en: {
      title: 'AI Integration Freelancer: LLM, RAG & AI Agents | Aymen Jallouli',
      description:
        'Freelance AI engineer who adds LLMs, RAG and AI agents to real products: assistants that know your documents, live video avatars, automation. React, Python, AWS.',
      h1: 'AI integration, inside a product people *use*.',
      intro:
        'I am a freelance AI engineer. I connect language models to your website, your app or your internal tools, and I build the software around them: the screen, the API, the data and the hosting.',
      needsH: 'What you can ask me for',
      needs: [
        ['An assistant that knows your business', 'It answers from your own documents and data, not from the open internet. This is called RAG (retrieval-augmented generation).'],
        ['A chatbot or concierge on your site', 'It answers visitors, helps them choose and passes the request to you. Mlik’A, a car-rental site I built, has one.'],
        ['AI agents that do a task', 'They read, sort, draft or fill in, then hand the result to a person who approves it.'],
        ['Voice and live video avatars', 'People talk to the AI out loud. I work on this every day on li-fe.ai and Persohap.'],
      ],
      howH: 'How a project goes',
      how: [
        ['Pick one task', 'We choose a single job that takes your team time, and write down what a good answer looks like.'],
        ['Test it on your data', 'A small version runs on your real examples, so you can judge the answers before paying for the full build.'],
        ['Build it into your tools', 'Sign-in, limits on cost and access, logs, and a clear way for a person to take over.'],
        ['Watch it in use', 'We read real conversations together and correct what is weak.'],
      ],
      workH: 'AI products I have worked on',
      faqH: 'Questions people ask',
      faq: [
        ['Which AI models do you use?', 'Mostly Claude on Amazon Bedrock. The choice depends on your data, your budget and where the data must be stored, and I keep the code open to changing model later.'],
        ['Do I need a lot of data to start?', 'No. A set of documents, a price list or a help centre is often enough for a first assistant.'],
        ['Will the AI make mistakes?', 'Yes, sometimes. That is why I limit it to your sources, show where an answer comes from when possible, and keep a person in charge of anything important.'],
        ['Can you add AI to an existing app?', 'Yes. I can work with your current code and team, and connect the AI part through an API.'],
        ['How much does it cost?', 'It depends on the task and the number of users. Tell me what you want to automate and I will send you a written quote.'],
      ],
      cta: 'Tell me which task you want the AI to *take over*.',
    },
    fr: {
      title: 'Intégration IA en entreprise : LLM, RAG, agents | Aymen Jallouli',
      description:
        'Ingénieur IA freelance : j’intègre des LLM, du RAG et des agents IA dans de vrais produits. Assistants branchés sur vos documents, avatars vidéo, automatisation.',
      h1: 'L’intégration IA, dans un produit qu’on *utilise*.',
      intro:
        'Je suis ingénieur IA freelance. Je connecte des modèles de langage à votre site, à votre application ou à vos outils internes, et je construis le logiciel autour : l’écran, l’API, les données et l’hébergement.',
      needsH: 'Ce que vous pouvez me demander',
      needs: [
        ['Un assistant qui connaît votre activité', 'Il répond à partir de vos propres documents et données, pas d’Internet en général. C’est ce qu’on appelle le RAG (génération augmentée par récupération).'],
        ['Un chatbot ou un concierge sur votre site', 'Il répond aux visiteurs, les aide à choisir et vous transmet la demande. Mlik’A, un site de location de voitures que j’ai réalisé, en a un.'],
        ['Des agents IA qui font une tâche', 'Ils lisent, trient, rédigent ou remplissent, puis une personne valide le résultat.'],
        ['De la voix et des avatars vidéo en direct', 'On parle à l’IA à voix haute. J’y travaille tous les jours sur li-fe.ai et Persohap.'],
      ],
      howH: 'Comment se passe un projet',
      how: [
        ['Choisir une seule tâche', 'On part d’un travail qui prend du temps à votre équipe, et on écrit ce qu’est une bonne réponse.'],
        ['Tester sur vos données', 'Une petite version tourne sur vos vrais exemples : vous jugez les réponses avant de payer le projet complet.'],
        ['L’intégrer à vos outils', 'Connexion, limites de coût et d’accès, historique, et un moyen clair de passer la main à une personne.'],
        ['Suivre l’usage', 'On relit ensemble de vraies conversations et on corrige ce qui est faible.'],
      ],
      workH: 'Des produits IA sur lesquels j’ai travaillé',
      faqH: 'Les questions qu’on me pose',
      faq: [
        ['Quels modèles d’IA utilisez-vous ?', 'Surtout Claude sur Amazon Bedrock. Le choix dépend de vos données, de votre budget et du lieu de stockage, et le code reste ouvert à un changement de modèle.'],
        ['Faut-il beaucoup de données pour commencer ?', 'Non. Quelques documents, une grille de tarifs ou un centre d’aide suffisent souvent pour un premier assistant.'],
        ['L’IA va-t-elle se tromper ?', 'Oui, parfois. C’est pourquoi je la limite à vos sources, j’affiche l’origine de la réponse quand c’est possible, et une personne garde la main sur tout ce qui est important.'],
        ['Pouvez-vous ajouter de l’IA à une application existante ?', 'Oui. Je peux travailler avec votre code et votre équipe, et brancher la partie IA par une API.'],
        ['Combien ça coûte ?', 'Cela dépend de la tâche et du nombre d’utilisateurs. Dites-moi ce que vous voulez automatiser et je vous envoie un devis écrit.'],
      ],
      cta: 'Dites-moi quelle tâche l’IA doit *prendre en charge*.',
    },
  },
  {
    id: 'website',
    quote: 'vitrine',
    work: ['arcadi-batiment', 'aziz-souai-filmmaker-photographe', 'zontes-368-g-tunisie'],
    en: {
      title: 'Website Creation, Freelance Web Developer in Tunisia | Aymen Jallouli',
      description:
        'Freelance website creation for small businesses in Tunisia and France: custom design, fast pages, mobile first, basic SEO included. Showcase sites in 7–10 days.',
      h1: 'Website creation, made for *your* business.',
      intro:
        'I design and build websites for small businesses, from Ariana, near Tunis. No template: the pages, the pictures and the words start from what you do and who you want to reach.',
      needsH: 'What you can ask me for',
      needs: [
        ['A showcase website', 'Who you are, what you do, how to reach you. Up to 5 custom pages, delivered in 7 to 10 days.'],
        ['An online store', 'Catalogue, cart, cash on delivery or card payment, and a dashboard for orders. Usually 3 to 4 weeks.'],
        ['A site with booking', 'Customers pick a date and you get an alert. Mlik’A, a car-rental site I built, works this way.'],
        ['A site in two or three languages', 'French, English or Arabic, with each language written for its own readers and for search.'],
      ],
      howH: 'How a project goes',
      how: [
        ['A first talk', 'Your goal, your customers, the sites you like and dislike. You then get a written quote.'],
        ['The design', 'You see the real pages early, on your phone as well as on a computer.'],
        ['The build', 'A private link shows the site growing, and you comment as we go.'],
        ['Going live', 'Domain name, hosting, Google Search Console, and a short lesson on how to use it.'],
      ],
      workH: 'Websites I have delivered',
      faqH: 'Questions people ask',
      faq: [
        ['How much does a website cost?', 'It depends on the number of pages and options, such as booking, payment or several languages. Choose what you need in the quote builder and I will send you a price.'],
        ['How long does it take?', 'A showcase site takes 7 to 10 days once I have your texts and pictures. A store usually takes 3 to 4 weeks.'],
        ['Will my site appear on Google?', 'The technical base is included: fast pages, clear titles, a sitemap and Search Console. Reaching the first places also takes useful content and time, and nobody can promise a position.'],
        ['Do you work with clients outside Tunisia?', 'Yes. I delivered the site of ARCADI BÂTIMENT, an engineering firm near Paris, and we can do everything by video call, in French or English.'],
        ['Can you look after the site afterwards?', 'Yes, with a monthly care plan: hosting, backups, updates and small changes.'],
      ],
      cta: 'Tell me about your business. Let’s *put it online*.',
    },
    fr: {
      title: 'Création de site web en Tunisie, développeur freelance | Aymen Jallouli',
      description:
        'Création de site web pour petites entreprises en Tunisie et en France : design sur mesure, pages rapides, mobile d’abord, SEO de base inclus. Site vitrine en 7 à 10 jours.',
      h1: 'Création de site web, pensée pour *votre* activité.',
      intro:
        'Je conçois et je développe des sites web pour les petites entreprises, depuis l’Ariana, près de Tunis. Pas de modèle tout fait : les pages, les images et les mots partent de ce que vous faites et des clients que vous voulez toucher.',
      needsH: 'Ce que vous pouvez me demander',
      needs: [
        ['Un site vitrine', 'Qui vous êtes, ce que vous faites, comment vous joindre. Jusqu’à 5 pages sur mesure, livrées en 7 à 10 jours.'],
        ['Une boutique en ligne', 'Catalogue, panier, paiement à la livraison ou par carte, et un tableau de bord des commandes. En général 3 à 4 semaines.'],
        ['Un site avec réservation', 'Le client choisit une date et vous recevez une alerte. Mlik’A, un site de location de voitures que j’ai réalisé, fonctionne ainsi.'],
        ['Un site en deux ou trois langues', 'Français, anglais ou arabe, avec des textes écrits pour chaque public et pour la recherche.'],
      ],
      howH: 'Comment se passe un projet',
      how: [
        ['Un premier échange', 'Votre objectif, vos clients, les sites que vous aimez ou non. Vous recevez ensuite un devis écrit.'],
        ['Le design', 'Vous voyez vite de vraies pages, sur téléphone comme sur ordinateur.'],
        ['Le développement', 'Un lien privé montre le site qui avance, et vous commentez au fur et à mesure.'],
        ['La mise en ligne', 'Nom de domaine, hébergement, Google Search Console, et une courte prise en main.'],
      ],
      workH: 'Des sites que j’ai livrés',
      faqH: 'Les questions qu’on me pose',
      faq: [
        ['Combien coûte un site web ?', 'Cela dépend du nombre de pages et des options : réservation, paiement, plusieurs langues. Choisissez ce qu’il vous faut dans le configurateur et je vous envoie un prix.'],
        ['Combien de temps faut-il ?', 'Un site vitrine prend 7 à 10 jours une fois vos textes et photos reçus. Une boutique prend en général 3 à 4 semaines.'],
        ['Mon site apparaîtra-t-il sur Google ?', 'La base technique est incluse : pages rapides, titres clairs, plan du site et Search Console. Atteindre les premières places demande aussi du contenu utile et du temps, et personne ne peut promettre une position.'],
        ['Travaillez-vous avec des clients hors de Tunisie ?', 'Oui. J’ai livré le site d’ARCADI BÂTIMENT, un bureau d’études près de Paris. Tout peut se faire en visio, en français ou en anglais.'],
        ['Pouvez-vous vous occuper du site ensuite ?', 'Oui, avec une formule mensuelle : hébergement, sauvegardes, mises à jour et petites modifications.'],
      ],
      cta: 'Parlez-moi de votre activité. *Mettons-la en ligne*.',
    },
  },
  {
    id: 'redesign',
    quote: 'vitrine',
    work: ['arcadi-batiment', 'mlika-location-de-voitures', 'aziz-souai-filmmaker-photographe'],
    en: {
      title: 'Website Redesign Without Losing Your Google Ranking | Aymen Jallouli',
      description:
        'Freelance website redesign: a faster, clearer site that keeps its Google ranking. Old addresses redirected, content kept, mobile first. Tunisia, France and remote.',
      h1: 'Website redesign that keeps what *works*.',
      intro:
        'Your site is slow, dated or hard to use on a phone? I rebuild it with a new design and clean code, and I protect what it has already earned on Google.',
      needsH: 'Signs it is time to redesign',
      needs: [
        ['It is slow', 'Visitors leave before the page appears, above all on mobile data.'],
        ['It looks like another company', 'Your work has moved on, but the site still shows the old offer, old photos or old prices.'],
        ['You cannot change anything yourself', 'Every small correction needs a developer, so nothing gets corrected.'],
        ['It brings no requests', 'People visit but do not call, write or book, because the next step is not clear.'],
      ],
      howH: 'How I protect your ranking',
      how: [
        ['List every page', 'Before touching the design, I note each address and which ones bring visitors from Google.'],
        ['Keep the content that ranks', 'Useful pages stay. Weak ones are merged or rewritten, not deleted without a reason.'],
        ['Redirect the old addresses', 'Each old link leads to its new page, so visitors and Google never meet an error.'],
        ['Check after launch', 'I follow Search Console in the weeks after and correct what needs it.'],
      ],
      workH: 'The level of design you can expect',
      faqH: 'Questions people ask',
      faq: [
        ['Will I lose my place on Google?', 'Small movements are normal for a few weeks after a redesign. Big losses usually come from deleted pages and missing redirects, and that is the part I plan first.'],
        ['Can I keep my domain name and emails?', 'Yes. The address stays the same, and your email is not touched.'],
        ['Can you work from my WordPress site?', 'Yes. I take the content from it, and we decide together whether to stay on WordPress or move to something lighter.'],
        ['Will the site be offline?', 'No. The new version is prepared on a private link, and the switch takes place once you approve it.'],
        ['How much does a redesign cost?', 'It depends mostly on the number of pages to move. Send me your address and I will tell you what I would change, with a quote.'],
      ],
      cta: 'Send me your address. I’ll tell you what I would *change*.',
    },
    fr: {
      title: 'Refonte de site web sans perdre son référencement | Aymen Jallouli',
      description:
        'Refonte de site web par un développeur freelance : un site plus rapide et plus clair qui garde sa place sur Google. Redirections, contenus conservés, mobile d’abord.',
      h1: 'Une refonte de site web qui garde ce qui *marche*.',
      intro:
        'Votre site est lent, daté ou difficile à utiliser sur téléphone ? Je le reconstruis avec un nouveau design et un code propre, en protégeant ce qu’il a déjà gagné sur Google.',
      needsH: 'Les signes qu’il est temps',
      needs: [
        ['Il est lent', 'Les visiteurs partent avant que la page s’affiche, surtout sur mobile.'],
        ['Il ne vous ressemble plus', 'Votre métier a évolué, mais le site montre encore l’ancienne offre, les anciennes photos ou les anciens prix.'],
        ['Vous ne pouvez rien modifier', 'Chaque petite correction demande un développeur, alors rien n’est corrigé.'],
        ['Il n’apporte aucune demande', 'On le visite, mais on n’appelle pas, on n’écrit pas, on ne réserve pas : l’étape suivante n’est pas claire.'],
      ],
      howH: 'Comment je protège votre référencement',
      how: [
        ['Lister chaque page', 'Avant de toucher au design, je note chaque adresse et celles qui amènent des visiteurs depuis Google.'],
        ['Garder ce qui se positionne', 'Les pages utiles restent. Les faibles sont regroupées ou réécrites, pas supprimées sans raison.'],
        ['Rediriger les anciennes adresses', 'Chaque ancien lien mène à sa nouvelle page : ni vos visiteurs ni Google ne tombent sur une erreur.'],
        ['Vérifier après la mise en ligne', 'Je suis la Search Console les semaines suivantes et je corrige ce qui doit l’être.'],
      ],
      workH: 'Le niveau de design à attendre',
      faqH: 'Les questions qu’on me pose',
      faq: [
        ['Vais-je perdre ma place sur Google ?', 'De petits mouvements sont normaux pendant quelques semaines. Les grosses pertes viennent souvent de pages supprimées et de redirections oubliées, et c’est ce que je prépare en premier.'],
        ['Puis-je garder mon nom de domaine et mes e-mails ?', 'Oui. L’adresse reste la même et vos e-mails ne sont pas touchés.'],
        ['Pouvez-vous partir de mon site WordPress ?', 'Oui. Je récupère le contenu, et on décide ensemble de rester sur WordPress ou de passer à quelque chose de plus léger.'],
        ['Le site sera-t-il hors ligne ?', 'Non. La nouvelle version est préparée sur un lien privé, et la bascule se fait quand vous l’avez validée.'],
        ['Combien coûte une refonte ?', 'Cela dépend surtout du nombre de pages à déplacer. Envoyez-moi votre adresse : je vous dis ce que je changerais, avec un devis.'],
      ],
      cta: 'Envoyez-moi votre adresse. Je vous dis ce que je *changerais*.',
    },
  },
  {
    id: 'developer',
    quote: 'webapp',
    work: ['persohap', 'pipeluma', 'mlika-location-de-voitures'],
    en: {
      title: 'Freelance Full Stack Developer: React, Node.js, Python | Aymen Jallouli',
      description:
        'Hire a freelance full stack developer: React, Next.js, TypeScript, Python (FastAPI), Node.js and AWS. Web apps, SaaS and internal tools, from the screen to the cloud.',
      h1: 'A freelance full stack developer for the *whole* app.',
      intro:
        'I build web applications from the interface to the server they run on. You deal with one person who knows every part of the product, whether you are starting from an idea or adding to a running team.',
      needsH: 'What you can ask me for',
      needs: [
        ['A first version of your product', 'Accounts, the main feature, an admin panel and a live address, so you can show it to real users. Usually 4 to 8 weeks.'],
        ['An internal tool', 'The spreadsheet your team fights with, turned into a small app with roles and history.'],
        ['Help inside your team', 'I join your sprints, work in your repository and write code the next person can read.'],
        ['A SaaS with subscriptions', 'Sign-up, plans, payment with Stripe, emails and follow-up of your customers.'],
      ],
      howH: 'How we work together',
      how: [
        ['Scope', 'A written list of what is in and what is out, with steps and dates.'],
        ['Build', 'Small deliveries on a test site you can open at any time.'],
        ['Deploy', 'Docker, automatic deployment and AWS, or the hosting you already have.'],
        ['Hand over', 'The code and the accounts are yours, with notes to carry on without me if you wish.'],
      ],
      workH: 'Applications I have built or worked on',
      faqH: 'Questions people ask',
      faq: [
        ['What technologies do you use?', 'React, Next.js and TypeScript for the interface; Python (FastAPI) and Node.js for the server; PostgreSQL or MongoDB for the data; Docker, Terraform and AWS to run it. I have also used Angular and Spring Boot.'],
        ['Can you join an existing project?', 'Yes. I start by reading the code and fixing something small, so both sides can judge the fit quickly.'],
        ['Where are you based, and which languages do you speak?', 'In Ariana, near Tunis (UTC+1), so office hours match most of Europe. I work in English and French, and Arabic is my first language.'],
        ['Are you open to a full-time job?', 'I am open to talking about it. I am also open to relocation and eligible for a work visa. My CV is at the bottom of this page.'],
        ['How do you charge?', 'A fixed price when the scope is clear, agreed in writing before the start. For longer help inside a team, we agree on a rhythm together.'],
      ],
      cta: 'Tell me what you want to *build*.',
    },
    fr: {
      title: 'Développeur full stack freelance : React, Node.js, Python | Aymen Jallouli',
      description:
        'Développeur full stack freelance à Tunis : React, Next.js, TypeScript, Python (FastAPI), Node.js et AWS. Applications web, SaaS et outils internes, de l’écran au cloud.',
      h1: 'Un développeur full stack freelance pour *toute* l’application.',
      intro:
        'Je développe des applications web, de l’interface au serveur qui les fait tourner. Vous avez un seul interlocuteur qui connaît chaque partie du produit, que vous partiez d’une idée ou que vous renforciez une équipe.',
      needsH: 'Ce que vous pouvez me demander',
      needs: [
        ['Une première version de votre produit', 'Des comptes, la fonction principale, un espace d’administration et une adresse en ligne pour la montrer à de vrais utilisateurs. En général 4 à 8 semaines.'],
        ['Un outil interne', 'Le tableur que votre équipe subit, transformé en petite application avec des rôles et un historique.'],
        ['Un renfort dans votre équipe', 'Je rejoins vos sprints, je travaille dans votre dépôt et j’écris un code que la personne suivante peut lire.'],
        ['Un SaaS avec abonnements', 'Inscription, formules, paiement avec Stripe, e-mails et suivi de vos clients.'],
      ],
      howH: 'Comment on travaille ensemble',
      how: [
        ['Cadrer', 'Une liste écrite de ce qui est inclus ou non, avec des étapes et des dates.'],
        ['Construire', 'De petites livraisons sur un site de test que vous ouvrez quand vous voulez.'],
        ['Déployer', 'Docker, déploiement automatique et AWS, ou l’hébergement que vous avez déjà.'],
        ['Transmettre', 'Le code et les comptes sont à vous, avec des notes pour continuer sans moi si vous le souhaitez.'],
      ],
      workH: 'Des applications que j’ai construites ou sur lesquelles je travaille',
      faqH: 'Les questions qu’on me pose',
      faq: [
        ['Quelles technologies utilisez-vous ?', 'React, Next.js et TypeScript pour l’interface ; Python (FastAPI) et Node.js pour le serveur ; PostgreSQL ou MongoDB pour les données ; Docker, Terraform et AWS pour l’hébergement. J’ai aussi utilisé Angular et Spring Boot.'],
        ['Pouvez-vous rejoindre un projet existant ?', 'Oui. Je commence par lire le code et corriger quelque chose de petit, pour que chacun puisse vite juger si ça fonctionne.'],
        ['Où êtes-vous basé et quelles langues parlez-vous ?', 'À l’Ariana, près de Tunis (UTC+1) : les horaires correspondent à ceux d’une grande partie de l’Europe. Je travaille en français et en anglais, et l’arabe est ma langue maternelle.'],
        ['Êtes-vous ouvert à un poste à temps plein ?', 'Je suis ouvert à la discussion. Je suis aussi ouvert à la relocalisation et éligible à un visa de travail. Mon CV est en bas de cette page.'],
        ['Comment facturez-vous ?', 'Un prix fixe quand le périmètre est clair, convenu par écrit avant de commencer. Pour un renfort plus long dans une équipe, on fixe un rythme ensemble.'],
      ],
      cta: 'Dites-moi ce que vous voulez *construire*.',
    },
  },
];

export const SERVICE_PAGES = PAGES.map((p) => ({ ...SERVICE_LINKS.find((l) => l.id === p.id), ...p }));

export { servicePath };
export const getServicePage = (lang, slug) => SERVICE_PAGES.find((s) => s.slug[lang] === slug);
