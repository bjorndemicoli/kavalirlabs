import { CALENDLY_URL, serviceNavigation } from '../data/site';
import { trackVideoPlayback } from './video-analytics';

const containerId = 'GTM-MGLMDN9G';
const productionOrigin = 'https://kavalirlabs.com';
const disableKey = 'ga-disable-G-0XNRQQCLPZ';
const deniedConsent = {
  analytics_storage: 'denied',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
} as const;

const serviceSlugs = new Map<string, string>(Object.values(serviceNavigation).map(({ path }) => [
  path, path.split('/')[2],
]));

// Keep only known campaign values. A standard parameter name alone does not make
// its contents safe. Add Kavalir Labs campaign codes here when campaigns launch.
const campaignValues: Record<string, readonly string[]> = {
  utm_source: ['google', 'bing', 'linkedin', 'facebook', 'instagram', 'newsletter', 'kavalirlabs', 'whatsapp', 'email'],
  utm_medium: ['organic', 'social', 'email', 'referral', 'cpc', 'paid_social', 'display', 'organic_social', 'messaging'],
  utm_campaign: [],
  utm_id: [],
  utm_content: [],
  utm_term: [],
};

const referralOrigins = new Set([
  productionOrigin, 'https://www.google.com', 'https://www.google.com.mt', 'https://www.bing.com',
  'https://www.linkedin.com', 'https://www.facebook.com', 'https://m.facebook.com',
  'https://l.facebook.com', 'https://www.instagram.com', 'https://l.instagram.com',
]);

type VideoEvent = 'video_start' | 'video_progress' | 'video_complete';
type AnalyticsEvent =
  | { event: 'generate_lead' | 'email_click' }
  | { event: 'consultation_click'; cta_location: 'homepage_contact' }
  | { event: 'service_click'; service_slug: string }
  | { event: VideoEvent; video_id: string; video_percent: number | null };

const analyticsWindow = window as Window & {
  dataLayer?: (object | IArguments)[];
  [disableKey]?: boolean;
};

let active = false;
let container: HTMLScriptElement | undefined;
let listeners: AbortController | undefined;

export function track(event: AnalyticsEvent) {
  if (!active) return;
  try {
    analyticsWindow.dataLayer?.push(event);
  } catch {
    // A vendor error must not affect forms, links or video playback.
  }
}

function trackLink(event: MouseEvent) {
  if ((event.type === 'auxclick' && event.button !== 1) || !(event.target instanceof Element)) return;
  const link = event.target.closest<HTMLAnchorElement>('a[href]');
  if (!link) return;

  if (link.dataset.analyticsConsultation === 'homepage_contact' && link.href === CALENDLY_URL) {
    track({ event: 'consultation_click', cta_location: 'homepage_contact' });
  } else if (link.hasAttribute('data-analytics-service')) {
    const slug = serviceSlugs.get(link.getAttribute('href') ?? '');
    if (slug) track({ event: 'service_click', service_slug: slug });
  } else if (link.hasAttribute('data-analytics-email') && link.protocol === 'mailto:') {
    track({ event: 'email_click' });
  }
}

function pageLocation(canonical: URL) {
  const incoming = new URLSearchParams(location.search);
  const safe = new URL(canonical.pathname, canonical.origin);
  for (const [key, values] of Object.entries(campaignValues)) {
    const value = incoming.get(key)?.toLowerCase();
    if (value && values.includes(value)) safe.searchParams.set(key, value);
  }
  return safe.href;
}

function pageReferrer() {
  if (!document.referrer) return '';
  const origin = new URL(document.referrer).origin;
  return referralOrigins.has(origin) ? origin + '/' : '';
}

export function enableAnalytics() {
  // Preview hosts, headless WebDriver sessions and noncanonical pages stay inert.
  if (!import.meta.env.PROD || location.origin !== productionOrigin || navigator.webdriver || container) return;
  const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) return;
  const url = new URL(canonical.href);
  if (url.origin !== productionOrigin) return;

  const layer = (analyticsWindow.dataLayer ??= []);
  function consent(_action: 'consent', _phase: 'default' | 'update', _state: Record<string, string>) {
    layer.push(arguments);
  }
  analyticsWindow[disableKey] = false;
  consent('consent', 'default', deniedConsent);
  consent('consent', 'update', { ...deniedConsent, analytics_storage: 'granted' });
  layer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  layer.push({
    event: 'kavalir_analytics_ready',
    page_location: pageLocation(url),
    page_referrer: pageReferrer(),
  });

  container = document.createElement('script');
  container.async = true;
  container.referrerPolicy = 'no-referrer';
  container.src = `https://www.googletagmanager.com/gtm.js?id=${containerId}`;
  container.addEventListener('error', () => {
    active = false;
    listeners?.abort();
  }, { once: true });

  active = true;
  listeners = new AbortController();
  document.addEventListener('click', trackLink, { signal: listeners.signal });
  document.addEventListener('auxclick', trackLink, { signal: listeners.signal });
  trackVideoPlayback(listeners.signal, (event, video_id, video_percent) => track({ event, video_id, video_percent }));
  document.head.append(container);
}

function removeAnalyticsCookies() {
  const paths = new Set(['/']);
  let path = '';
  for (const part of location.pathname.split('/').filter(Boolean)) {
    path += '/' + part;
    paths.add(path);
    paths.add(path + '/');
  }

  try {
    for (const cookie of document.cookie.split(';')) {
      const name = cookie.split('=', 1)[0].trim();
      if (!/^_(?:ga(?:_[a-z\d_]+)?|gid|gat(?:_[a-z\d_]+)?)$/i.test(name)) continue;
      for (const scope of paths) {
        const expired = `${name}=; Max-Age=0; Path=${scope}`;
        document.cookie = expired;
        if (location.origin === productionOrigin) document.cookie = `${expired}; Domain=kavalirlabs.com`;
      }
    }
  } catch {
    // Cookie access can be disabled by the browser.
  }
}

export function disableAnalytics() {
  active = false;
  analyticsWindow[disableKey] = true;
  listeners?.abort();
  container?.remove();
  removeAnalyticsCookies();
  // Removing a script does not unload the code it already ran.
  return Boolean(container);
}
