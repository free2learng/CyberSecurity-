import { M } from './content';
export type Mod = (typeof M)[number];
export const mods = M;
export const nSteps = (m: Mod) => m.lessons.length + 2;
export const totalSteps = M.reduce((a: number, m: Mod) => a + nSteps(m), 0);
export const stepHref = (mi: number, si: number) => `/learn/${M[mi].id}/${si + 1}`;
export const seenIn = (m: Mod, v: Record<string, 1>) => { let s = 0; for (let i = 0; i < nSteps(m); i++) if (v[`${m.id}-${i + 1}`]) s++; return s; };
