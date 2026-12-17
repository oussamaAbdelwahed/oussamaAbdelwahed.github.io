export enum Project {
  CODE_REVIEW = 'codeReview',
  RAG = 'rag',
  EVALUATION = 'evaluation',
  ALGORITHMS = 'algorithms',
}

export const PROJECTS: { id: Project; stack: string[]; url?: string }[] = [
  {
    id: Project.CODE_REVIEW,
    stack: ['Claude Code', 'Open Code Review', 'LLM-as-judge', 'Node.js'],
  },
  {
    id: Project.RAG,
    stack: ['LlamaIndex', 'Pinecone', 'Docling', 'LlamaParse', 'Hugging Face', 'Groq'],
  },
  {
    id: Project.EVALUATION,
    stack: ['Golden datasets', 'Precision / Recall / F1', 'Prompt injection'],
  },
  {
    id: Project.ALGORITHMS,
    stack: ['TypeScript', 'Graph theory'],
    url: 'https://github.com/oussamaAbdelwahed/algorithms',
  },
];

export enum SkillGroup {
  FRONTEND = 'frontend',
  BACKEND = 'backend',
  DATA = 'data',
  AI = 'ai',
  TOOLS = 'tools',
  FOUNDATIONS = 'foundations',
}

export const SKILLS: Record<Exclude<SkillGroup, SkillGroup.FOUNDATIONS>, string[]> = {
  [SkillGroup.FRONTEND]: ['React', 'TypeScript', 'Vite', 'MUI', 'TanStack Query', 'Angular'],
  [SkillGroup.BACKEND]: ['Node.js', 'NestJS', 'Golang', 'REST APIs', 'Camunda'],
  [SkillGroup.DATA]: ['PostgreSQL', 'MongoDB', 'Redis', 'ClickHouse', 'Elasticsearch'],
  [SkillGroup.AI]: [
    'RAG',
    'LlamaIndex',
    'Pinecone',
    'Embeddings',
    'Rerankers',
    'LLM evaluation',
    'MCP',
    'Claude Code',
  ],
  [SkillGroup.TOOLS]: ['Git', 'Docker', 'AWS (S3, SES)', 'Sentry', 'Vitest', 'Cypress'],
};

export const CERTIFICATIONS = [
  {
    title: 'MongoDB Certified Associate Developer',
    issuer: 'MongoDB · 2024',
    url: 'https://www.credly.com/badges/7b0d7830-bb1c-4ab5-aa23-48a65d3c5574',
  },
  {
    title: 'MongoDB Certified Associate Data Modeler',
    issuer: 'MongoDB · 2025',
    url: 'https://www.credly.com/badges/b37c6d69-686b-4a1d-9ee2-49ca4fa65235',
  },
  {
    title: 'TypeScript Generics',
    issuer: 'Total TypeScript',
    url: 'https://res.cloudinary.com/total-typescript/image/upload/v1711399082/certificate/0d7e02be-d6b6-4d81-bfd4-ac1f06b78d6e/typescript-generics.png',
  },
  {
    title: 'TypeScript Type Transformations',
    issuer: 'Total TypeScript',
    url: 'https://res.cloudinary.com/total-typescript/image/upload/v1711398638/certificate/0d7e02be-d6b6-4d81-bfd4-ac1f06b78d6e/type-transformations.png',
  },
  {
    title: 'Big Data Fundamentals',
    issuer: 'UC San Diego · Coursera · 2021',
    url: 'https://coursera.org/share/b9744b5d7c8fc72f9d66e52b057fb41e',
  },
  {
    title: 'Mathematics for Machine Learning: Linear Algebra',
    issuer: 'Imperial College London · Coursera',
    url: 'https://www.coursera.org/account/accomplishments/verify/5EBS9KSVUA5V',
  },
  {
    title: 'Blockchain Practitioner',
    issuer: 'IBM · 2022',
    url: 'https://www.credly.com/go/UqeQx7hT',
  },
];
