import type { EmotionCache } from '@emotion/cache';
import { Container, CssBaseline, GlobalStyles } from '@mui/material';
import { BookCall } from './components/BookCall';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { Footer } from './components/Footer';
import { Services } from './components/Services';
import { Skills } from './components/Skills';
import { useLightPrint } from './hooks/useLightPrint';
import { DirectionProvider } from './theme/direction';

const globalStyles = {
  html: { scrollBehavior: 'smooth' },
  '@media print': { '.no-print': { display: 'none !important' } },
};

export const App = ({ cache }: { cache?: EmotionCache }) => {
  useLightPrint();

  return (
    <DirectionProvider cache={cache}>
      <CssBaseline enableColorScheme />
      <GlobalStyles styles={globalStyles} />
      <Header />
      <BookCall />
      <Container component="main" maxWidth="md">
        <Hero />
        <Services />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </Container>
      <Footer />
    </DirectionProvider>
  );
};
