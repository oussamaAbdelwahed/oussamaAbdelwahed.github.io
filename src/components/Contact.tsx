import { Link, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { PROFILE, SectionId } from '../content/profile';
import { Section } from './Section';

export const Contact = () => {
  const { t } = useTranslation();

  return (
    <Section id={SectionId.CONTACT}>
      <Typography sx={{ mb: 1 }}>{t('contact.text')}</Typography>
      {[`mailto:${PROFILE.email}`, PROFILE.linkedin, PROFILE.github].map((href) => (
        <Typography key={href}>
          <Link href={href}>{href.replace(/^(mailto:|https:\/\/(www\.)?)/, '')}</Link>
        </Typography>
      ))}
    </Section>
  );
};
