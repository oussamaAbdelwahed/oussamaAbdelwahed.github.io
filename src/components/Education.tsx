import { Link, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { CERTIFICATIONS } from '../content/catalog';
import { SectionId } from '../content/profile';
import { Section } from './Section';

enum Degree {
  ENGINEER = 'engineer',
  LICENSE = 'license',
}

export const Education = () => {
  const { t } = useTranslation();

  return (
    <Section id={SectionId.EDUCATION}>
      {Object.values(Degree).map((degree) => (
        <div key={degree}>
          <Typography variant="h3">{t(`education.${degree}`)}</Typography>
          <Typography color="text.secondary" sx={{ mb: 2 }}>
            {t(`education.${degree}School`)}
          </Typography>
        </div>
      ))}
      <Typography variant="h3" sx={{ mt: 3 }}>
        {t('education.certifications')}
      </Typography>
      <ul>
        {CERTIFICATIONS.map(({ title, issuer, url }) => (
          <li key={title}>
            <Typography variant="body2" sx={{ mb: 0.5 }}>
              <strong>{title}</strong>
              {` · ${issuer} · `}
              <Link href={url}>{t('actions.verify')}</Link>
            </Typography>
          </li>
        ))}
      </ul>
      <Typography variant="h3" sx={{ mt: 3 }}>
        {t('education.languagesTitle')}
      </Typography>
      <Typography>{t('education.languages')}</Typography>
    </Section>
  );
};
