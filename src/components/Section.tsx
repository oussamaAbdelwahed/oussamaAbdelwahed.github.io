import { Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import type { PropsWithChildren } from 'react';
import { useTranslation } from 'react-i18next';
import { AnalyticsEvent, track } from '../analytics';
import { SectionId } from '../content/profile';

export const Section = ({ id, children }: PropsWithChildren<{ id: SectionId }>) => {
  const { t } = useTranslation();

  return (
    <Box component="section" id={id} sx={{ py: 6, scrollMarginTop: 72 }}>
      <Typography variant="h2" sx={{ mb: 3 }}>
        {t(`sections.${id}`)}
      </Typography>
      {/* opacity stays 1 so that printing never hides unscrolled sections */}
      <motion.div
        initial={{ y: 16 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true }}
        onViewportEnter={() => track(AnalyticsEvent.SECTION_VIEWED, { section: id })}
      >
        {children}
      </motion.div>
    </Box>
  );
};
