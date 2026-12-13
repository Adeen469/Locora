// Sentry error monitoring, gated on VITE_SENTRY_DSN. No DSN = no-op,
// zero network calls. Set VITE_SENTRY_DSN in Vercel to enable.
export function initMonitoring() {
  const dsn = (import.meta as any).env?.VITE_SENTRY_DSN;
  if (!dsn) return;
  const s = document.createElement('script');
  s.src = 'https://browser.sentry-cdn.com/8.47.0/bundle.min.js';
  s.crossOrigin = 'anonymous';
  s.onload = () => (window as any).Sentry?.init({ dsn, tracesSampleRate: 0.1 });
  document.head.appendChild(s);
}
