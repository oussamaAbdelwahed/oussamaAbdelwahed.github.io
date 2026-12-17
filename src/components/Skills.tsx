import { Box, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { SKILLS, SkillGroup } from '../content/catalog';
import { SectionId } from '../content/profile';
import { Section } from './Section';
import { Tags } from './Tags';

export const Skills = () => {
  const { t } = useTranslation();
  const itemsOf = (group: SkillGroup): string[] =>
    group === SkillGroup.FOUNDATIONS ? t('foundations', { returnObjects: true }) : SKILLS[group];

  return (
    <Section id={SectionId.SKILLS}>
      <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { sm: '1fr 1fr' } }}>
        {Object.values(SkillGroup).map((group) => (
          <div key={group}>
            <Typography variant="h3" sx={{ mb: 1 }}>
              {t(`skills.${group}`)}
            </Typography>
            <Tags items={itemsOf(group)} />
          </div>
        ))}
      </Box>
    </Section>
  );
};
