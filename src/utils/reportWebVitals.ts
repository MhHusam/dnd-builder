import type { Metric } from 'web-vitals';

// Logs Core Web Vitals to the console. INP matters most here: it shows how fast typing, clicks and drags respond.
// The attribution build adds which element and phase caused a slow result.
const log = ({ name, value, rating, attribution }: Metric & { attribution?: unknown }) =>
  console.log(`[web-vitals] ${name}: ${Math.round(value * 1000) / 1000} (${rating})`, attribution);

export async function reportWebVitals() {
  const { onINP, onLCP, onCLS } = await import('web-vitals/attribution');
  onINP(log, { reportAllChanges: true });
  onLCP(log);
  onCLS(log, { reportAllChanges: true });
}
