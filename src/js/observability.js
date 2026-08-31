import { onCLS, onFCP, onINP, onLCP, onTTFB } from 'web-vitals';

const MAX_ITEMS = 50;

export function initObservability(target = window) {
  const store = {
    errors: [],
    metrics: [],
    startedAt: new Date().toISOString(),
  };

  target.__SITE_OBSERVABILITY__ = store;

  target.addEventListener('error', (event) => {
    record(store.errors, {
      type: 'error',
      message: event.message || 'Erro não identificado',
      source: event.filename || null,
      line: event.lineno || null,
      column: event.colno || null,
      timestamp: Date.now(),
    });
  });

  target.addEventListener('unhandledrejection', (event) => {
    record(store.errors, {
      type: 'unhandledrejection',
      message: errorMessage(event.reason),
      timestamp: Date.now(),
    });
  });

  const reportMetric = (metric) => {
    const payload = {
      name: metric.name,
      value: metric.value,
      rating: metric.rating,
      delta: metric.delta,
      id: metric.id,
      timestamp: Date.now(),
    };

    record(store.metrics, payload);
    sendMetric(payload, target);
  };

  [onCLS, onFCP, onINP, onLCP, onTTFB].forEach((subscribe) => {
    subscribe(reportMetric);
  });
  initOptionalSentry().catch((error) => {
    record(store.errors, {
      type: 'observability-init',
      message: errorMessage(error),
      timestamp: Date.now(),
    });
  });

  return store;
}

function record(collection, value) {
  collection.push(value);
  if (collection.length > MAX_ITEMS) collection.shift();
}

function errorMessage(reason) {
  if (reason instanceof Error) return reason.message;
  if (typeof reason === 'string') return reason;

  try {
    return JSON.stringify(reason);
  } catch {
    return 'Rejeição não serializável';
  }
}

function sendMetric(metric, target) {
  const endpoint = import.meta.env.VITE_OBSERVABILITY_ENDPOINT;
  const sampleRate = clamp(Number(import.meta.env.VITE_OBSERVABILITY_SAMPLE_RATE || 0), 0, 1);

  if (!endpoint || sampleRate === 0 || Math.random() > sampleRate) return;

  try {
    const url = new URL(endpoint, target.location.href);
    const body = JSON.stringify({ metric, page: target.location.pathname });
    target.navigator.sendBeacon?.(url, new Blob([body], { type: 'application/json' }));
  } catch {
    // Configuração inválida não pode quebrar a experiência principal.
  }
}

async function initOptionalSentry() {
  const dsn = import.meta.env.VITE_SENTRY_DSN;
  if (!dsn) return;

  const Sentry = await import('@sentry/browser');
  Sentry.init({
    dsn,
    environment: import.meta.env.MODE,
    sendDefaultPii: false,
    tracesSampleRate: 0,
  });
}

function clamp(value, min, max) {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}
