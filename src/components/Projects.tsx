import { GitHub } from '@mui/icons-material';
import { Box, Button, Card, CardContent, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { AnalyticsEvent, track } from '../analytics';
import { PROJECTS } from '../content/catalog';
import { SectionId } from '../content/profile';
import { Section } from './Section';
import { Tags } from './Tags';

export const Projects = () => {
  const { t } = useTranslation();

  return (
    <Section id={SectionId.PROJECTS}>
      <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { sm: '1fr 1fr' } }}>
        {PROJECTS.map(({ id, stack, url }) => (
          <Card key={id} variant="outlined">
            <CardContent
              sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, height: '100%' }}
            >
              <Typography variant="h3">{t(`projects.${id}.title`)}</Typography>
              <Typography variant="body2" sx={{ flex: 1 }}>
                {t(`projects.${id}.text`)}
              </Typography>
              <Tags items={stack} />
              {url && (
                <Button
                  href={url}
                  startIcon={<GitHub />}
                  sx={{ alignSelf: 'flex-start' }}
                  onClick={() => track(AnalyticsEvent.PROJECT_LINK_CLICKED, { project: id })}
                >
                  {t('actions.code')}
                </Button>
              )}
            </CardContent>
          </Card>
        ))}
      </Box>
    </Section>
  );
};
