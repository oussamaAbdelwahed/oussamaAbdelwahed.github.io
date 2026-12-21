import { Box, Container, Link, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { AnalyticsEvent, track } from '../analytics';
import { COMPANY } from '../content/profile';

export const Footer = () => {
  const { t } = useTranslation();

  return (
    <Box component="footer" sx={{ py: 4, borderTop: 1, borderColor: 'divider' }}>
      <Container maxWidth="md">
        <Typography variant="body2">
          {t('company.billing')} <bdi>{COMPANY.legalName}</bdi>, {t('company.registered')}{' '}
          {COMPANY.city}, {t('company.country')}.
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {t('company.taxId')} <bdi>{COMPANY.taxId}</bdi> ·{' '}
          <Link
            href={COMPANY.registryUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track(AnalyticsEvent.COMPANY_VERIFIED)}
          >
            {t('company.verify')}
          </Link>
        </Typography>
        <Typography variant="caption" color="text.secondary" component="p" sx={{ mt: 1 }}>
          {t('company.privacy')}
        </Typography>
      </Container>
    </Box>
  );
};
