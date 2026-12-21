import posthog from 'posthog-js';
import { POSTHOG } from './content/profile';

export enum AnalyticsEvent {
  SECTION_VIEWED = 'section_viewed',
  CONTACT_CLICKED = 'contact_clicked',
  PROJECT_LINK_CLICKED = 'project_link_clicked',
  CV_SAVED = 'cv_saved',
  LANGUAGE_CHANGED = 'language_changed',
  THEME_TOGGLED = 'theme_toggled',
  BOOK_CALL_CLICKED = 'book_call_clicked',
  SERVICES_CTA_CLICKED = 'services_cta_clicked',
  COMPANY_VERIFIED = 'company_verified',
}

export enum ContactChannel {
  EMAIL = 'email',
  GITHUB = 'github',
  LINKEDIN = 'linkedin',
}

const OPT_OUT_KEY = 'analytics-opt-out';
const LOCAL_HOSTS = ['localhost', '127.0.0.1'];

let started = false;

// ?notrack keeps the owner's own visits out of the data, persistently per browser
export const initAnalytics = (hostname: string = window.location.hostname): void => {
  if (LOCAL_HOSTS.includes(hostname)) return;
  if (new URLSearchParams(window.location.search).has('notrack')) {
    window.localStorage.setItem(OPT_OUT_KEY, '1');
  }
  if (window.localStorage.getItem(OPT_OUT_KEY)) return;

  posthog.init(POSTHOG.token, {
    api_host: POSTHOG.apiHost,
    ui_host: POSTHOG.uiHost,
    capture_pageview: 'history_change',
    session_recording: { maskAllInputs: true },
  });
  started = true;
};

export const track = (event: AnalyticsEvent, properties?: Record<string, string>): void => {
  if (started) posthog.capture(event, properties);
};
