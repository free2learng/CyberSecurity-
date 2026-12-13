'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { mods } from '@/lib/course';
import { load, update } from '@/lib/progress';
import Quiz from '@/components/Quiz';

const pick = () => {
  const pool: any[] = [];
  mods.forEach((m: any) => m.quiz.forEach((q: any) => pool.push({ m: m.name, ...q })));
  for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
  return pool.slice(0, 10);
};
export default function Review() {
  const [qs, setQs] = useState<any[] | null>(null);
  const [best, setBest] = useState<number | null>(null);
  const [n, setN] = useState(0);
  useEffect(() => { setQs(pick()); setBest(load().r); }, [n]);
  return (
    <>
      <div className="labhead"><p className="crumb">All modules · mixed review</p><h2>Mixed review</h2>
        <p>Ten random questions from across the course.{best != null ? ` Your best so far: ${best}/10.` : ''}</p></div>
      {qs && <Quiz key={n} qs={qs} showMod onDone={(s) => update((p) => { if (p.r == null || s > p.r) p.r = s; })} />}
      <div className="row"><button className="pri" onClick={() => setN(n + 1)}>New set of questions</button><Link className="btn" href="/">Back to overview</Link></div>
    </>
  );
}
