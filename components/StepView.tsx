'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { mods, nSteps, stepHref } from '@/lib/course';
import { load, update } from '@/lib/progress';
import LessonPlayer from './LessonPlayer';
import Lab from './Lab';
import Quiz from './Quiz';

export default function StepView({ modId, step }: { modId: string; step: number }) {
  const router = useRouter();
  const mi = mods.findIndex((m: any) => m.id === modId);
  const m = mods[mi];
  const n = nSteps(m), L = m.lessons.length, si = Math.min(Math.max(step - 1, 0), n - 1);
  const [seen, setSeen] = useState<Record<string, 1>>({});
  useEffect(() => { update((p) => { p.v[`${m.id}-${si + 1}`] = 1; }); setSeen(load().v); window.scrollTo({ top: 0 }); }, [m.id, si]);
  const prev = si > 0 ? stepHref(mi, si - 1) : mi > 0 ? stepHref(mi - 1, nSteps(mods[mi - 1]) - 1) : '/';
  const next = si < n - 1 ? stepHref(mi, si + 1) : mi < mods.length - 1 ? stepHref(mi + 1, 0) : '/review';
  const nextLabel = si < n - 1 ? 'Next' : mi < mods.length - 1 ? 'Next module' : 'Mixed review';
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      const a = document.activeElement?.tagName || '';
      if (/INPUT|SELECT|TEXTAREA/.test(a)) return;
      if (e.key === 'ArrowRight') router.push(next);
      if (e.key === 'ArrowLeft') router.push(prev);
    };
    document.addEventListener('keydown', k); return () => document.removeEventListener('keydown', k);
  }, [next, prev, router]);

  return (
    <>
      {si < L && <LessonPlayer key={`${m.id}-${si}`} l={m.lessons[si]} modName={m.name} idx={si} total={L} />}
      {si === L && (
        <>
          <div className="labhead"><p className="crumb">{m.name} · hands-on lab</p><h2>{m.lab.t}</h2><p>{m.lab.i}</p></div>
          <Lab id={m.id} />
        </>
      )}
      {si > L && (
        <>
          <div className="labhead"><p className="crumb">{m.name} · quiz</p><h2>Check what stuck</h2><p>{m.quiz.length} questions. Pick an answer to see the explanation.</p></div>
          <Quiz qs={m.quiz} onDone={(s) => update((p) => { p.q[m.id] = s; })} />
        </>
      )}
      <nav className="steps" aria-label="Steps">
        <Link className="btn" href={prev}>Back</Link>
        <div className="dots">
          {Array.from({ length: n }, (_, i) => (
            <Link key={i} href={stepHref(mi, i)} className={i === si ? 'on' : seen[`${m.id}-${i + 1}`] ? 'seen' : ''}
              aria-label={i < L ? `Lesson ${i + 1}` : i === L ? 'Lab' : 'Quiz'} aria-current={i === si ? 'step' : undefined}>
              {i < L ? i + 1 : i === L ? 'Lab' : 'Quiz'}
            </Link>
          ))}
        </div>
        <Link className="btn pri" href={next}>{nextLabel}</Link>
      </nav>
    </>
  );
}
