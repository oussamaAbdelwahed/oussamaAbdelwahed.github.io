import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { App } from './App';
import { i18n, Locale } from './i18n';

afterEach(async () => {
  cleanup();
  window.history.replaceState(null, '', '/');
  await i18n.changeLanguage(Locale.EN);
});

const pageText = (): string => document.body.textContent ?? '';

describe('portfolio', () => {
  it('shows every section in English by default', () => {
    render(<App />);
    ['Experience', 'AI & engineering projects', 'Skills', 'Education & certifications', 'Contact']
      .map((name) => screen.getByRole('heading', { level: 2, name }))
      .forEach((heading) => expect(heading).toBeTruthy());
  });

  it('switches to French and updates the document language', async () => {
    render(<App />);
    fireEvent.click(screen.getByRole('link', { name: 'FR' }));
    expect(await screen.findByRole('heading', { level: 2, name: 'Expérience' })).toBeTruthy();
    expect(document.documentElement.lang).toBe(Locale.FR);
  });

  it('publishes email and profiles but no phone number or internal figures', () => {
    render(<App />);
    expect(document.querySelector('a[href="mailto:ousabdelwahed@gmail.com"]')).toBeTruthy();
    expect(document.querySelector('a[href^="tel:"]')).toBeNull();
    expect(pageText()).not.toMatch(/\+216|26 693|39 countries|4M\+|legacy debt/i);
  });

  it('prints with the light theme, then restores the dark one', () => {
    render(<App />);
    const root = document.documentElement;
    root.classList.remove('light');
    root.classList.add('dark');
    fireEvent(window, new Event('beforeprint'));
    expect(root.classList.contains('light')).toBe(true);
    fireEvent(window, new Event('afterprint'));
    expect(root.classList.contains('dark')).toBe(true);
  });

  it('no longer mentions the refactoring roadmap in either language', async () => {
    render(<App />);
    expect(pageText()).not.toMatch(/technical roadmap/i);
    fireEvent.click(screen.getByRole('link', { name: 'FR' }));
    await screen.findByRole('heading', { level: 2, name: 'Expérience' });
    expect(pageText()).not.toMatch(/roadmap technique/i);
  });

  it('switches to Arabic, right-to-left, keeping tech names in Latin letters', async () => {
    render(<App />);
    fireEvent.click(screen.getByRole('link', { name: 'AR' }));
    expect(await screen.findByRole('heading', { level: 2, name: 'الخبرة' })).toBeTruthy();
    expect(document.documentElement.lang).toBe(Locale.AR);
    expect(document.documentElement.dir).toBe('rtl');
    expect(pageText()).toContain('NestJS');
    expect(pageText()).not.toMatch(/\+216|26 693|legacy debt|roadmap/i);
  });

  it('isolates dates and company names so mixed text keeps its reading order', async () => {
    render(<App />);
    fireEvent.click(screen.getByRole('link', { name: 'AR' }));
    await screen.findByRole('heading', { level: 2, name: 'الخبرة' });
    const isolated = Array.from(document.querySelectorAll('bdi')).map((node) => node.textContent);
    expect(isolated).toContain('مارس 2025');
    expect(isolated).toContain('حتى الآن');
    expect(isolated).toContain('Intuitiv Group');
  });

  it('gives each language its own address and follows it', async () => {
    render(<App />);
    expect(screen.getByRole('link', { name: 'FR' }).getAttribute('href')).toBe('/fr/');
    expect(screen.getByRole('link', { name: 'AR' }).getAttribute('href')).toBe('/ar/');
    expect(screen.getByRole('link', { name: 'EN' }).getAttribute('href')).toBe('/');
    fireEvent.click(screen.getByRole('link', { name: 'FR' }));
    await screen.findByRole('heading', { level: 2, name: 'Expérience' });
    expect(window.location.pathname).toBe('/fr/');
  });

  it('goes back to left-to-right when leaving Arabic', async () => {
    render(<App />);
    fireEvent.click(screen.getByRole('link', { name: 'AR' }));
    await screen.findByRole('heading', { level: 2, name: 'الخبرة' });
    fireEvent.click(screen.getByRole('link', { name: 'EN' }));
    expect(await screen.findByRole('heading', { level: 2, name: 'Experience' })).toBeTruthy();
    expect(document.documentElement.dir).toBe('ltr');
  });

  it('never links the repository that holds company documents', () => {
    render(<App />);
    expect(document.querySelector('a[href*="rag-hyperparams"]')).toBeNull();
  });
});

describe('book a call', () => {
  it('renders a localized button wired to the Cal.com link', async () => {
    render(<App />);
    const button = screen.getByText('Book a call').closest('[data-cal-link]');
    expect(button?.getAttribute('data-cal-link')).toBeTruthy();
    await i18n.changeLanguage(Locale.FR);
    expect(await screen.findByText('Réserver un appel')).toBeTruthy();
  });
});

describe('services and company', () => {
  it('offers the vibe-coded rescue service first, reachable from nav and hero', () => {
    render(<App />);
    const headings = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent);
    expect(headings[0]).toBe('From vibe-coded prototype to production');
    expect(screen.getByRole('link', { name: 'Services' }).getAttribute('href')).toBe('#services');
    expect(
      screen.getByRole('link', { name: 'Rescue my vibe-coded app' }).getAttribute('href'),
    ).toBe('#services');
    ['Audit', 'Harden & rebuild', 'Ongoing support'].forEach((name) =>
      expect(screen.getByRole('heading', { level: 3, name })).toBeTruthy(),
    );
  });

  it.each([
    [Locale.EN, 'Invoiced by'],
    [Locale.FR, 'Facturé par'],
    [Locale.AR, 'تصدر الفواتير'],
  ])('names the billing company and its tax id in %s', async (locale, phrase) => {
    await i18n.changeLanguage(locale);
    render(<App />);
    expect(pageText()).toContain(phrase);
    expect(pageText()).toContain('NPCP TechForge SUARL');
    expect(pageText()).toContain('1852832F');
    expect(document.querySelector('a[href*="registre-entreprises.tn"]')).toBeTruthy();
    expect(pageText()).not.toMatch(/revolution|El Alia|Bizerte, Tunisia/i);
  });
});
