import { Chip, Stack } from '@mui/material';

export const Tags = ({ items }: { items: string[] }) => (
  <Stack direction="row" useFlexGap flexWrap="wrap" gap={1}>
    {items.map((item) => (
      <Chip key={item} label={item} size="small" variant="outlined" />
    ))}
  </Stack>
);
