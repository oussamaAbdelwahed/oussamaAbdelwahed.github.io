export enum Position {
  MARKETPARTS = 'marketparts',
  AMALTHEA = 'amalthea',
  SCHEDULER = 'scheduler',
}

export enum Internship {
  INTUITIV = 'intuitiv',
  ISET = 'iset',
}

export interface Period {
  from: string;
  to?: string;
}

export interface Job extends Period {
  id: Position;
  company: string;
  stack: string[];
}

export const JOBS: Job[] = [
  {
    id: Position.MARKETPARTS,
    company: 'Marketparts',
    from: '2025-03',
    stack: [
      'React 19',
      'TypeScript',
      'NestJS',
      'PostgreSQL',
      'ClickHouse',
      'Elasticsearch',
      'Redis',
      'AWS S3',
      'Docker',
      'Angular',
    ],
  },
  {
    id: Position.AMALTHEA,
    company: 'Amalthea',
    from: '2022-09',
    to: '2025-02',
    stack: ['React', 'TypeScript', 'Golang', 'MongoDB', 'CubeJS', 'Camunda', 'Docker', 'AWS'],
  },
  {
    id: Position.SCHEDULER,
    company: 'ATS Digital Dev',
    from: '2022-02',
    to: '2022-08',
    stack: ['React', 'NestJS', 'TypeScript', 'MongoDB', 'Cypress', 'Docker'],
  },
];

export const INTERNSHIPS: (Period & { id: Internship; company: string })[] = [
  { id: Internship.INTUITIV, company: 'Intuitiv Group', from: '2019-02', to: '2019-06' },
  { id: Internship.ISET, company: 'ISET Bizerte', from: '2018-02', to: '2018-04' },
];
