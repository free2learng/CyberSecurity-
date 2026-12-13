'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { mods, nSteps, stepHref } from '@/lib/course';
import { load } from '@/lib/progress';

export default function ModuleOverview({ modId }: { modId: string }) {
  const mi = mods.findIndex((m: any) => m.id === modId);
  const m = mods[mi];
  const L = m.lessons.length;
  const [v, setV] = useState<Record<string, 1>>({});
  const [q, setQ] = useState<number | undefined>();
  useEffect(() => { const p = load(); setV(p.v); setQ(p.q[m.id]); }, [m.id]);
  const items = [
    ...m.lessons.map((l: any, i: number) => ({ n: String(i + 1), t: l.t, d: l.k, tag: l.cs ? 'Real case' : '' })),
    { n: 'Lab', t: (s => s.charAt(0).toUpperCase() + s.slice(1))(m.lab.t.replace(/^Lab: /, '')), d: m.lab.i, tag: 'Hands-on' },
    { n: 'Quiz', t: 'Check what stuck', d: `${m.quiz.length} questions with explanations.`, tag: q == null ? '' : `${q}/${m.quiz.length}` },
  ];
  let start = 0; for (let i = 0; i < nSteps(m); i++) if (!v[`${m.id}-${i + 1}`]) { start = i; break; }
  return (
    <div className="labhead">
      <p className="crumb">Module {mi + 1} of {mods.length}</p>
      <h2>{m.name}</h2>
      <p>{m.sum} {L} lessons, a hands-on lab and a quiz.</p>
      <div className="row"><Link className="btn pri" href={stepHref(mi, start)}>{Object.keys(v).some((k) => k.startsWith(m.id + '-')) ? 'Continue this module' : 'Start lesson 1'}</Link></div>
      <ol className="ovw">
        {items.map((it, i) => (
          <li key={i} className={v[`${m.id}-${i + 1}`] ? 'done' : ''}>
            <Link href={stepHref(mi, i)}>
              <span className="n" aria-hidden="true">{it.n}</span>
              <span><h3>{it.t}</h3><p>{it.d}</p></span>
              {it.tag ? <span className="tag g">{it.tag}</span> : <span />}
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
