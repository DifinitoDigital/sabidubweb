/**
 * SabiDub's own page-view counter (no third-party analytics).
 * Sends the page path, title, where the visitor came from and the browser
 * language. The server works out the country; no IP address is kept.
 * A lasting visitor id is only used when the visitor accepted cookies.
 */

const API = process.env.NEXT_PUBLIC_API_URL || "https://back.sabidub.com";
const CONSENT_KEY = "sabidub_cookie_consent";
const VISITOR_KEY = "sabidub_vid";
const SESSION_KEY = "sabidub_sid";

// Read at first load, before the URL cleaner removes the utm_ tags.
const firstParams =
  typeof window !== "undefined" ? new URLSearchParams(window.location.search) : null;
const firstReferrer = typeof document !== "undefined" ? document.referrer : "";

let lastPath: string | null = null;
let sentFirst = false;

function randomId() {
  try {
    return crypto.randomUUID();
  } catch {
    return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;
  }
}

function sessionId() {
  try {
    let id = sessionStorage.getItem(SESSION_KEY);
    if (!id) {
      id = randomId();
      sessionStorage.setItem(SESSION_KEY, id);
    }
    return id;
  } catch {
    return randomId();
  }
}

function visitorId() {
  try {
    if (localStorage.getItem(CONSENT_KEY) !== "accepted") return undefined;
    let id = localStorage.getItem(VISITOR_KEY);
    if (!id) {
      id = randomId();
      localStorage.setItem(VISITOR_KEY, id);
    }
    return id;
  } catch {
    return undefined;
  }
}

function enabled() {
  if (typeof window === "undefined") return false;
  // Count only the live site, not previews or local runs.
  return /(^|\.)sabidub\.com$/.test(window.location.hostname);
}

export function trackPageview(url: string) {
  if (!enabled()) return;
  const path = ((url || "/").split(/[?#]/)[0] || "/").slice(0, 300);
  if (path === lastPath) return; // query-only changes are the same page
  lastPath = path;

  const first = !sentFirst;
  sentFirst = true;
  const body: Record<string, string> = {
    path,
    sessionId: sessionId(),
    title: document.title.slice(0, 200),
    language: (navigator.language || "").slice(0, 20),
  };
  const vid = visitorId();
  if (vid) body.visitorId = vid;
  if (first) {
    if (firstReferrer) body.referrer = firstReferrer.slice(0, 500);
    const utm = {
      utmSource: firstParams?.get("utm_source"),
      utmMedium: firstParams?.get("utm_medium"),
      utmCampaign: firstParams?.get("utm_campaign"),
    };
    for (const [k, v] of Object.entries(utm)) if (v) body[k] = v.slice(0, 100);
  }

  // Let the page title settle after a route change.
  setTimeout(() => {
    body.title = document.title.slice(0, 200);
    fetch(`${API}/web-analytics/pageview`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      keepalive: true,
    }).catch(() => {});
  }, 300);
}
