import '@fontsource-variable/inter';
import '@fontsource-variable/noto-sans-arabic';
import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App';
import { initAnalytics } from './analytics';
import { i18n, localeFromPath } from './i18n';

const root = document.getElementById('root');

initAnalytics();

window.addEventListener('popstate', () => {
  void i18n.changeLanguage(localeFromPath(window.location.pathname));
});

if (root) {
  const app = (
    <StrictMode>
      <App />
    </StrictMode>
  );
  // pre-rendered pages already hold the content; the dev server serves an empty root
  if (root.childElementCount > 0) hydrateRoot(root, app);
  else createRoot(root).render(app);
}
