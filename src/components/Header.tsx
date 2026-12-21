import { DarkMode, LightMode } from '@mui/icons-material';
import { AppBar, Box, Button, Container, IconButton, Toolbar, useColorScheme } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { AnalyticsEvent, track } from '../analytics';
import { SectionId } from '../content/profile';
import { Locale, localePath } from '../i18n';

enum Mode {
  LIGHT = 'light',
  DARK = 'dark',
}

export const Header = () => {
  const { t, i18n } = useTranslation();
  const { mode, systemMode, setMode } = useColorScheme();
  const isDark = (mode === 'system' ? systemMode : mode) === Mode.DARK;

  return (
    <AppBar position="sticky" color="default" elevation={0} className="no-print">
      <Container maxWidth="md">
        <Toolbar disableGutters sx={{ gap: 0.5 }}>
          <Box component="nav" sx={{ flex: 1, display: { xs: 'none', sm: 'flex' }, gap: 0.5 }}>
            {Object.values(SectionId).map((id) => (
              <Button key={id} color="inherit" href={`#${id}`}>
                {t(`nav.${id}`)}
              </Button>
            ))}
          </Box>
          <Box sx={{ flex: 1, display: { sm: 'none' } }} />
          {Object.values(Locale).map((locale) => (
            <Button
              key={locale}
              href={localePath(locale)}
              hrefLang={locale}
              size="small"
              sx={{ minWidth: 40 }}
              variant={i18n.resolvedLanguage === locale ? 'contained' : 'text'}
              onClick={(event) => {
                event.preventDefault();
                track(AnalyticsEvent.LANGUAGE_CHANGED, { language: locale });
                window.history.pushState(null, '', localePath(locale));
                void i18n.changeLanguage(locale);
              }}
            >
              {locale.toUpperCase()}
            </Button>
          ))}
          <IconButton
            aria-label={t('actions.theme')}
            onClick={() => {
              track(AnalyticsEvent.THEME_TOGGLED, { to: isDark ? Mode.LIGHT : Mode.DARK });
              setMode(isDark ? Mode.LIGHT : Mode.DARK);
            }}
          >
            {isDark ? <LightMode /> : <DarkMode />}
          </IconButton>
        </Toolbar>
      </Container>
    </AppBar>
  );
};
