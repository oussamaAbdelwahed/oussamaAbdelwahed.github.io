import { Email, GitHub, LinkedIn, PictureAsPdf, RocketLaunch } from '@mui/icons-material';
import { Avatar, Button, Chip, Stack, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { AnalyticsEvent, ContactChannel, track } from '../analytics';
import photo from '../assets/photo.webp';
import { PROFILE, SectionId } from '../content/profile';

export const Hero = () => {
  const { t } = useTranslation();

  return (
    <Stack
      direction={{ xs: 'column-reverse', sm: 'row' }}
      alignItems="center"
      spacing={4}
      sx={{ py: 8 }}
    >
      <Stack spacing={2} alignItems="flex-start" sx={{ flex: 1 }}>
        <Chip color="primary" variant="outlined" label={t('hero.availability')} />
        <Typography variant="h1">{t('hero.name')}</Typography>
        <Typography variant="h5" component="p" color="primary" fontWeight={600}>
          {t('hero.role')}
        </Typography>
        <Typography>{t('hero.pitch')}</Typography>
        <Typography color="text.secondary">{t('hero.location')}</Typography>
        <Stack direction="row" useFlexGap flexWrap="wrap" gap={1} className="no-print">
          <Button
            variant="contained"
            startIcon={<RocketLaunch />}
            href={`#${SectionId.SERVICES}`}
            onClick={() => track(AnalyticsEvent.SERVICES_CTA_CLICKED)}
          >
            {t('actions.rescue')}
          </Button>
          <Button
            variant="outlined"
            startIcon={<Email />}
            href={`mailto:${PROFILE.email}`}
            onClick={() => track(AnalyticsEvent.CONTACT_CLICKED, { channel: ContactChannel.EMAIL })}
          >
            {t('actions.contact')}
          </Button>
          <Button
            variant="outlined"
            startIcon={<GitHub />}
            href={PROFILE.github}
            onClick={() =>
              track(AnalyticsEvent.CONTACT_CLICKED, { channel: ContactChannel.GITHUB })
            }
          >
            GitHub
          </Button>
          <Button
            variant="outlined"
            startIcon={<LinkedIn />}
            href={PROFILE.linkedin}
            onClick={() =>
              track(AnalyticsEvent.CONTACT_CLICKED, { channel: ContactChannel.LINKEDIN })
            }
          >
            LinkedIn
          </Button>
          <Button
            startIcon={<PictureAsPdf />}
            onClick={() => {
              track(AnalyticsEvent.CV_SAVED);
              window.print();
            }}
          >
            {t('actions.cv')}
          </Button>
        </Stack>
      </Stack>
      <Avatar src={photo} alt={t('hero.photo')} sx={{ width: 220, height: 220 }} />
    </Stack>
  );
};
