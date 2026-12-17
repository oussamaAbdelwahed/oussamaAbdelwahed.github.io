import { Email, GitHub, LinkedIn, PictureAsPdf } from '@mui/icons-material';
import { Avatar, Button, Chip, Stack, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import photo from '../assets/photo.webp';
import { PROFILE } from '../content/profile';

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
        <Typography variant="h1">{PROFILE.name}</Typography>
        <Typography variant="h5" component="p" color="primary" fontWeight={600}>
          {t('hero.role')}
        </Typography>
        <Typography>{t('hero.pitch')}</Typography>
        <Typography color="text.secondary">{t('hero.location')}</Typography>
        <Stack direction="row" useFlexGap flexWrap="wrap" gap={1} className="no-print">
          <Button variant="contained" startIcon={<Email />} href={`mailto:${PROFILE.email}`}>
            {t('actions.contact')}
          </Button>
          <Button variant="outlined" startIcon={<GitHub />} href={PROFILE.github}>
            GitHub
          </Button>
          <Button variant="outlined" startIcon={<LinkedIn />} href={PROFILE.linkedin}>
            LinkedIn
          </Button>
          <Button startIcon={<PictureAsPdf />} onClick={() => window.print()}>
            {t('actions.cv')}
          </Button>
        </Stack>
      </Stack>
      <Avatar src={photo} alt={t('hero.photo')} sx={{ width: 220, height: 220 }} />
    </Stack>
  );
};
