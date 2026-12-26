import type { en } from './en';

export const fr: typeof en = {
  seo: {
    description:
      'Forward Deployed Engineer (FDE), full-stack senior et IA générative : React, TypeScript, Node.js, NestJS, PostgreSQL, RAG et évaluation de LLM. Du cadrage à la production.',
  },
  nav: {
    services: 'Services',
    experience: 'Expérience',
    projects: 'Projets',
    skills: 'Compétences',
    education: 'Formation',
    contact: 'Contact',
  },
  actions: {
    rescue: 'Sauver mon app codée à l’IA',
    theme: 'Basculer entre thème clair et sombre',
    cv: 'Enregistrer en PDF',
    contact: 'Me contacter',
    book: 'Réserver un appel',
    code: 'Code',
    verify: 'Vérifier',
  },
  hero: {
    role: 'Forward Deployed Engineer · Full-Stack Senior & IA générative',
    pitch:
      'Forward Deployed Engineer (FDE), j’ai une solide expérience des petites équipes, où l’auto-organisation, l’autonomie et la polyvalence sont essentielles. Je travaille au plus près du problème du client et je mène des plateformes web et des fonctionnalités d’IA générative du cadrage à la production, avec un diplôme d’ingénieur en génie logiciel et de solides bases en informatique.',
    availability: 'Ouvert aux missions freelance et aux opportunités',
    location: 'Tunisie · plus de 4 ans d’expérience',
    name: 'Oussama Abdelwahed',
    photo: 'Portrait d’Oussama Abdelwahed',
  },
  sections: {
    services: 'Du prototype codé à l’IA à la production',
    experience: 'Expérience',
    projects: 'Projets IA et ingénierie',
    skills: 'Compétences',
    education: 'Formation et certifications',
    contact: 'Contact',
  },
  present: 'Aujourd’hui',
  employer: 'Chez ATS Digital Dev depuis 2022, avec notamment ces missions clients.',
  experience: {
    marketparts: {
      title: 'Développeur Full-Stack Senior · Lead technique',
      summary:
        'Place de marché B2B de pièces automobiles entre grossistes de dizaines de pays, avec des millions de références.',
      bullets: [
        'Pilotage : faisabilité avec le CTO, revue des spécifications avec le PO, répartition des tâches, contrats d’API avec l’équipe Data, validation de bout en bout.',
        'Parcours d’achat B2B : recherche catalogue, panier multi-fournisseurs et commande.',
        'Tarification dynamique et allocation des quantités par programmation dynamique sous contraintes de conditionnement et de minimum de commande.',
        'Devis du back-office, exports de catalogues planifiés, tableaux de bord BI et migration d’Angular vers React.',
        'Migration d’une API partenaire d’Elasticsearch vers ClickHouse.',
        'Code reviews, tests, incidents de production et déploiements ; introduction du développement assisté par IA dans l’équipe.',
      ],
    },
    amalthea: {
      title: 'Développeur Full-Stack',
      summary:
        'Application Green FinTech d’analyse des risques environnementaux et climatiques des demandes de prêts professionnels.',
      bullets: [
        'Participation à l’architecture globale et aux choix technologiques.',
        'Data marketplace climat et environnement avec dictionnaire de données et KPI.',
        'Workflows d’évaluation des prêts au regard de la réglementation (taxonomie européenne, ESG).',
        'Tests unitaires, maintenance et accompagnement des développeurs juniors (conception, code reviews).',
      ],
    },
    scheduler: {
      title: 'Développeur Full-Stack · Projet de fin d’études',
      summary: 'Plateforme de planification de présence et d’occupation de bureaux.',
      bullets: [
        'Modèle de contraintes et algorithme de planification hebdomadaire.',
        'Saisie des souhaits et envoi automatique du planning par e-mail.',
        'Tests end-to-end avec Cypress.',
      ],
    },
  },
  internshipsTitle: 'Stages',
  internships: {
    intuitiv:
      'Suivi des performances des articles de Jeune Afrique : Node.js, React, GraphQL, MySQL.',
    iset: 'Planification des soutenances de stage : PHP/Laravel, MySQL.',
  },
  projects: {
    codeReview: {
      title: 'Benchmark de revue de code par IA',
      text: 'Comparaison d’Open Code Review et de Claude Code sur 150 pull requests de benchmarks publics, évaluées par un LLM juge (précision, rappel, F1).',
    },
    rag: {
      title: 'RAG sur documentation technique',
      text: 'Comparaison de parsers et de découpages fixe, sémantique et hiérarchique, avec embeddings et reranking cross-encoder, sur des questions de référence.',
    },
    evaluation: {
      title: 'Tests d’applications IA et RAG',
      text: 'Jeux de données de référence, tests de pertinence (précision, rappel, F1) et tests d’injection de prompt indirecte sur des agents LLM.',
    },
    algorithms: {
      title: 'Algorithmique',
      text: 'Algorithmes de graphes en TypeScript, comme la détection de cycles et le tri topologique.',
    },
  },
  skills: {
    frontend: 'Front-end',
    backend: 'Back-end',
    data: 'Données',
    ai: 'IA générative',
    tools: 'Outils',
    foundations: 'Fondamentaux',
  },
  foundations: [
    'Algorithmique et structures de données',
    'Conception orientée objet',
    'Bases de données',
    'Architecture logicielle',
    'Mathématiques',
  ],
  education: {
    engineer: 'Diplôme national d’ingénieur en informatique, spécialité génie logiciel',
    engineerSchool: 'Institut Supérieur d’Informatique (ISI) · 2019 – 2022',
    license: 'Licence appliquée en développement des systèmes d’information',
    licenseSchool: 'ISET Bizerte · 2016 – 2019',
    certifications: 'Certifications',
    languagesTitle: 'Langues',
    languages: 'Arabe (langue maternelle) · Français (courant, C1) · Anglais (professionnel, B2)',
  },
  services: {
    intro:
      'Vous avez construit votre MVP avec un outil d’IA et il doit maintenant tenir face à de vrais utilisateurs ? Je transforme les prototypes codés à l’IA en produits fiables, sécurisés et maintenables, en trois étapes.',
    audit: {
      title: 'Audit',
      text: 'Environ une semaine. Revue du code, de la sécurité, de l’architecture et de la scalabilité, puis rapport écrit avec feuille de route priorisée et devis au forfait.',
    },
    rebuild: {
      title: 'Consolidation & refonte',
      text: 'Livraison au forfait : ré-architecture, authentification et sécurité, tests automatisés, CI/CD, monitoring et déploiement, en conservant vos fonctionnalités.',
    },
    retainer: {
      title: 'Accompagnement continu',
      text: 'Suivi mensuel optionnel : corrections, nouvelles fonctionnalités, gestion des incidents et code reviews pour votre équipe.',
    },
    scope:
      'Refonte d’architecture et de code, plus finitions front-end sur votre design existant (pas de design de marque ni d’UX). Tarifs sur demande.',
  },
  company: {
    billing: 'Facturé par',
    registered: 'société immatriculée à',
    country: 'Tunisie',
    taxId: 'Matricule fiscal :',
    verify: 'Vérifier au registre national des entreprises',
    privacy:
      'Ce site utilise PostHog (UE) pour mesurer l’audience et enregistrer les sessions afin de comprendre son usage.',
  },
  contact: {
    text: 'Un projet ou un poste en tête ? Écrivez-moi.',
    trust: 'Les contrats et factures sont émis par une société tunisienne immatriculée.',
  },
};
