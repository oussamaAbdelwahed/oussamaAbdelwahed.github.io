import { Box, Card, CardContent, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { SectionId } from '../content/profile';
import { Section } from './Section';

enum ServiceStep {
  AUDIT = 'audit',
  REBUILD = 'rebuild',
  RETAINER = 'retainer',
}

export const Services = () => {
  const { t } = useTranslation();

  return (
    <Section id={SectionId.SERVICES}>
      <Typography sx={{ mb: 2 }}>{t('services.intro')}</Typography>
      <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { md: 'repeat(3, 1fr)' } }}>
        {Object.values(ServiceStep).map((step) => (
          <Card key={step} variant="outlined">
            <CardContent>
              <Typography variant="h3" sx={{ mb: 1 }}>
                {t(`services.${step}.title`)}
              </Typography>
              <Typography variant="body2">{t(`services.${step}.text`)}</Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
      <Typography color="text.secondary" sx={{ mt: 2 }}>
        {t('services.scope')}
      </Typography>
    </Section>
  );
};
