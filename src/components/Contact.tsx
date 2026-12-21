import { Link, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { AnalyticsEvent, ContactChannel, track } from '../analytics';
import { PROFILE, SectionId } from '../content/profile';
import { Section } from './Section';

const CHANNELS = [
  { channel: ContactChannel.EMAIL, href: `mailto:${PROFILE.email}` },
  { channel: ContactChannel.LINKEDIN, href: PROFILE.linkedin },
  { channel: ContactChannel.GITHUB, href: PROFILE.github },
];

export const Contact = () => {
  const { t } = useTranslation();

  return (
    <Section id={SectionId.CONTACT}>
      <Typography sx={{ mb: 1 }}>{t('contact.text')}</Typography>
      <Typography color="text.secondary" sx={{ mb: 1 }}>
        {t('contact.trust')}
      </Typography>
      {CHANNELS.map(({ channel, href }) => (
        <Typography key={href}>
          <Link href={href} onClick={() => track(AnalyticsEvent.CONTACT_CLICKED, { channel })}>
            {href.replace(/^(mailto:|https:\/\/(www\.)?)/, '')}
          </Link>
        </Typography>
      ))}
    </Section>
  );
};
