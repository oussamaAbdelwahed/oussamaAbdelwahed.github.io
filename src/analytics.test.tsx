import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from './App';
import { initAnalytics as startAnalytics } from './analytics';

const posthog = vi.hoisted(() => ({ init: vi.fn(), capture: vi.fn() }));
vi.mock('posthog-js', () => ({ default: posthog }));

const loadAnalytics = async () => {
  vi.resetModules();
  return import('./analytics');
};

beforeEach(() => {
  posthog.init.mockClear();
  posthog.capture.mockClear();
  window.localStorage.clear();
  window.history.replaceState(null, '', '/');
});
afterEach(cleanup);

describe('analytics', () => {
  it('stays off on localhost so development visits are not counted', async () => {
    const { initAnalytics } = await loadAnalytics();
    initAnalytics('localhost');
    expect(posthog.init).not.toHaveBeenCalled();
  });

  it('starts PostHog on the EU host with replay inputs masked', async () => {
    const { initAnalytics } = await loadAnalytics();
    initAnalytics('oussamaabdelwahed.github.io');
    const [token, options] = posthog.init.mock.calls[0];
    expect(token).toMatch(/^phc_/);
    expect(options).toMatchObject({
      api_host: 'https://eu.i.posthog.com',
      capture_pageview: 'history_change',
      session_recording: { maskAllInputs: true },
    });
  });

  it('opts the owner out for good with ?notrack', async () => {
    window.history.replaceState(null, '', '/?notrack');
    const first = await loadAnalytics();
    first.initAnalytics('oussamaabdelwahed.github.io');
    window.history.replaceState(null, '', '/');
    const second = await loadAnalytics();
    second.initAnalytics('oussamaabdelwahed.github.io');
    expect(posthog.init).not.toHaveBeenCalled();
  });

  it('does not capture before it started', async () => {
    const { AnalyticsEvent, track } = await loadAnalytics();
    track(AnalyticsEvent.CV_SAVED);
    expect(posthog.capture).not.toHaveBeenCalled();
  });

  it('records which contact channel and which language a visitor used', async () => {
    startAnalytics('oussamaabdelwahed.github.io');
    render(<App />);
    const email = document.querySelector('a[href^="mailto:"]');
    if (!email) throw new Error('email link missing');
    email.addEventListener('click', (event) => event.preventDefault());
    fireEvent.click(email);
    expect(posthog.capture).toHaveBeenCalledWith('contact_clicked', { channel: 'email' });
    fireEvent.click(screen.getByRole('link', { name: 'FR' }));
    expect(posthog.capture).toHaveBeenCalledWith('language_changed', { language: 'fr' });
  });
});
