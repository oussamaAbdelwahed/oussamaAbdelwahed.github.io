export const SITE_URL = 'https://oussamaabdelwahed.github.io';

// Cal.com username/event slug; set the real one after creating the event type
export const CAL_LINK = 'oussama-abdelwahed/30min';

// The project token is public by design: it can only send events
export const POSTHOG = {
  token: 'phc_y42wrgyMEGYkX64ewjYqYcdaswTJmHGYHEBcirMfVviw',
  apiHost: 'https://eu.i.posthog.com',
  uiHost: 'https://eu.posthog.com',
};

export const PROFILE = {
  name: 'Oussama Abdelwahed',
  email: 'ousabdelwahed@gmail.com',
  github: 'https://github.com/oussamaAbdelwahed',
  linkedin: 'https://www.linkedin.com/in/oussama-abdelwahed',
};

// Public registry data only (RNE extract); the street address is deliberately left out
export const COMPANY = {
  legalName: 'NPCP TechForge SUARL',
  taxId: '1852832F',
  city: 'Ariana',
  countryCode: 'TN',
  registryUrl: 'https://www.registre-entreprises.tn/rne-public/#/qr-code/validation/AGB4P5X7BFF7RV',
};

export enum SectionId {
  SERVICES = 'services',
  EXPERIENCE = 'experience',
  PROJECTS = 'projects',
  SKILLS = 'skills',
  EDUCATION = 'education',
  CONTACT = 'contact',
}
