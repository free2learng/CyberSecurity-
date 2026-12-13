'use client';
/* Progress is kept in this browser only (Phase 4 adds optional sign-in to sync it).
   Data read back from storage is treated as untrusted: only expected keys and types are kept. */
export type Progress = { v: Record<string, 1>; q: Record<string, number>; r: number | null };
const KEY = 'cf-progress';
const STEP = /^[a-z]+-\d{1,2}$/;
const MOD = /^[a-z]+$/;

function clean(raw: unknown): Progress {
  const out: Progress = { v: {}, q: {}, r: null };
  if (!raw || typeof raw !== 'object') return out;
  const o = raw as Record<string, unknown>;
  if (o.v && typeof o.v === 'object') for (const k of Object.keys(o.v)) if (STEP.test(k)) out.v[k] = 1;
  if (o.q && typeof o.q === 'object') for (const [k, n] of Object.entries(o.q)) if (MOD.test(k) && Number.isInteger(n) && (n as number) >= 0 && (n as number) <= 50) out.q[k] = n as number;
  if (Number.isInteger(o.r) && (o.r as number) >= 0 && (o.r as number) <= 10) out.r = o.r as number;
  return out;
}
export function load(): Progress {
  try { return clean(JSON.parse(localStorage.getItem(KEY) || '{}')); } catch { return clean(null); }
}
export function save(p: Progress) {
  try { localStorage.setItem(KEY, JSON.stringify(clean(p))); } catch {}
  window.dispatchEvent(new Event('cf-progress'));
}
export function update(fn: (p: Progress) => void) { const p = load(); fn(p); save(p); }
