import { EventAvailable } from '@mui/icons-material';
import { Fab } from '@mui/material';
import { getCalApi } from '@calcom/embed-react';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { CAL_LINK } from '../content/profile';

const CAL_NAMESPACE = 'book-call';

export const BookCall = () => {
  const { t } = useTranslation();

  useEffect(() => {
    void getCalApi({ namespace: CAL_NAMESPACE }).then((cal) =>
      cal('ui', { hideEventTypeDetails: false, layout: 'month_view' }),
    );
  }, []);

  return (
    <Fab
      variant="extended"
      color="primary"
      className="no-print"
      data-cal-namespace={CAL_NAMESPACE}
      data-cal-link={CAL_LINK}
      data-cal-config='{"layout":"month_view"}'
      sx={{ position: 'fixed', bottom: 24, insetInlineEnd: 24, gap: 1, zIndex: 'modal' }}
    >
      <EventAvailable />
      {t('actions.book')}
    </Fab>
  );
};
