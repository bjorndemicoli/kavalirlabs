const containerId = 'GTM-MGLMDN9G';
const productionOrigin = 'https://kavalirlabs.com';
const disableKey = 'ga-disable-G-0XNRQQCLPZ';
const deniedConsent = {
  analytics_storage: 'denied',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
} as const;

const campaignParameters = [
  'utm_source', 'utm_medium', 'utm_campaign', 'utm_id', 'utm_content', 'utm_term',
  'utm_source_platform', 'utm_creative_format', 'utm_marketing_tactic',
];
const campaignToken = /^[a-z\d][a-z\d_-]{0,99}$/i;
const longNumericToken = /^(?:\d[-_]*){7,}$/;

const referralOrigins = new Set([
  productionOrigin, 'https://www.google.com', 'https://www.google.com.mt', 'https://www.bing.com',
  'https://www.linkedin.com', 'https://www.facebook.com', 'https://m.facebook.com',
  'https://l.facebook.com', 'https://www.instagram.com', 'https://l.instagram.com',
]);

const analyticsWindow = window as Window & {
  dataLayer?: (object | IArguments)[];
  [disableKey]?: boolean;
};

let container: HTMLScriptElement | undefined;

function gtag(_command: 'consent', _phase: 'default' | 'update', _state: Record<string, string>) {
  analyticsWindow.dataLayer?.push(arguments);
}

export function trackLead() {
  if (analyticsWindow[disableKey] !== false || !container) return;
  try {
    analyticsWindow.dataLayer?.push({ event: 'generate_lead' });
  } catch {
    // A vendor error must not affect a successful form submission.
  }
}

function pageLocation(canonical: URL) {
  const incoming = new URLSearchParams(location.search);
  const safe = new URL(canonical.pathname, canonical.origin);
  for (const key of campaignParameters) {
    const value = incoming.get(key);
    // Keep public campaign tokens and drop obvious contact details, including phone numbers.
    if (value && campaignToken.test(value) && !longNumericToken.test(value)) safe.searchParams.set(key, value);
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
  analyticsWindow[disableKey] = false;
  gtag('consent', 'default', deniedConsent);
  gtag('consent', 'update', { ...deniedConsent, analytics_storage: 'granted' });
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
    analyticsWindow[disableKey] = true;
  }, { once: true });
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
  analyticsWindow[disableKey] = true;
  try {
    if (container) gtag('consent', 'update', deniedConsent);
  } catch {
    // Continue withdrawal if the vendor runtime fails.
  }
  container?.remove();
  removeAnalyticsCookies();
  // Removing a script does not unload the code it already ran.
  return Boolean(container);
}
