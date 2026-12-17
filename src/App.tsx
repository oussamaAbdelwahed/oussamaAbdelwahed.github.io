import { Container, CssBaseline, GlobalStyles, ThemeProvider } from '@mui/material';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { useLightPrint } from './hooks/useLightPrint';
import { theme } from './theme/theme';

const globalStyles = {
  html: { scrollBehavior: 'smooth' },
  '@media print': { '.no-print': { display: 'none !important' } },
};

export const App = () => {
  useLightPrint();

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline enableColorScheme />
      <GlobalStyles styles={globalStyles} />
      <Header />
      <Container component="main" maxWidth="md">
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </Container>
    </ThemeProvider>
  );
};
