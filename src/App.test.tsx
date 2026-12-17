import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { App } from './App';
import { i18n, Locale } from './i18n';

afterEach(async () => {
  cleanup();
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
    fireEvent.click(screen.getByRole('button', { name: 'FR' }));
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
    fireEvent.click(screen.getByRole('button', { name: 'FR' }));
    await screen.findByRole('heading', { level: 2, name: 'Expérience' });
    expect(pageText()).not.toMatch(/roadmap technique/i);
  });

  it('never links the repository that holds company documents', () => {
    render(<App />);
    expect(document.querySelector('a[href*="rag-hyperparams"]')).toBeNull();
  });
});
