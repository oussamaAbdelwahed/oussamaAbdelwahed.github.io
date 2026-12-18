import { Card, CardContent, Stack, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { INTERNSHIPS, JOBS, type Period } from '../content/experience';
import { SectionId } from '../content/profile';
import { Section } from './Section';
import { Tags } from './Tags';

export const Experience = () => {
  const { t, i18n } = useTranslation();
  const month = new Intl.DateTimeFormat(`${i18n.resolvedLanguage}-u-ca-gregory-nu-latn`, {
    month: 'short',
    year: 'numeric',
  });
  // bdi keeps each side of the range in order when the page is right-to-left
  const formatPeriod = ({ from, to }: Period) => (
    <>
      <bdi>{month.format(new Date(from))}</bdi> –{' '}
      <bdi>{to ? month.format(new Date(to)) : t('present')}</bdi>
    </>
  );

  return (
    <Section id={SectionId.EXPERIENCE}>
      <Typography color="text.secondary" sx={{ mb: 2 }}>
        {t('employer')}
      </Typography>
      <Stack spacing={2}>
        {JOBS.map((job) => (
          <Card key={job.id} variant="outlined">
            <CardContent>
              <Typography variant="h3">
                <bdi>{job.company}</bdi>
                {` · ${t(`experience.${job.id}.title`)}`}
              </Typography>
              <Typography variant="body2" color="primary" sx={{ mb: 1 }}>
                {formatPeriod(job)}
              </Typography>
              <Typography>{t(`experience.${job.id}.summary`)}</Typography>
              <ul>
                {t(`experience.${job.id}.bullets`, { returnObjects: true }).map((bullet) => (
                  <Typography component="li" variant="body2" key={bullet} sx={{ mb: 0.5 }}>
                    {bullet}
                  </Typography>
                ))}
              </ul>
              <Tags items={job.stack} />
            </CardContent>
          </Card>
        ))}
      </Stack>
      <Typography variant="h3" sx={{ mt: 4, mb: 1 }}>
        {t('internshipsTitle')}
      </Typography>
      {INTERNSHIPS.map((internship) => (
        <Typography key={internship.id} variant="body2" sx={{ mb: 1 }}>
          <strong>
            <bdi>{internship.company}</bdi> · {formatPeriod(internship)}
          </strong>
          {' — '}
          {t(`internships.${internship.id}`)}
        </Typography>
      ))}
    </Section>
  );
};
