'use client';
/* Progress is kept in this browser only (Phase 4 adds optional sign-in to sync it). */
export type Progress = { v: Record<string, 1>; q: Record<string, number>; r: number | null };
const KEY = 'cf-progress';
export function load(): Progress {
  const base: Progress = { v: {}, q: {}, r: null };
  try { return Object.assign(base, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch { return base; }
}
export function save(p: Progress) {
  try { localStorage.setItem(KEY, JSON.stringify(p)); } catch {}
  window.dispatchEvent(new Event('cf-progress'));
}
export function update(fn: (p: Progress) => void) { const p = load(); fn(p); save(p); }
