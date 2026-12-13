'use client';
import { useState } from 'react';
type Q = { q: string; o: string[]; a: number; why: string; m?: string };
export default function Quiz({ qs, onDone, showMod }: { qs: Q[]; onDone: (s: number) => void; showMod?: boolean }) {
  const [ans, setAns] = useState<Record<number, number>>({});
  const [round, setRound] = useState(0);
  const pick = (i: number, j: number) => {
    if (i in ans) return;
    const next = { ...ans, [i]: j }; setAns(next);
    if (Object.keys(next).length === qs.length) onDone(qs.filter((q, k) => next[k] === q.a).length);
  };
  const done = Object.keys(ans).length === qs.length;
  const score = qs.filter((q, k) => ans[k] === q.a).length;
  return (
    <div className="qz panel" key={round}>
      {qs.map((q, i) => (
        <div className="q" key={i}>
          <p>{i + 1}. {q.q}{showMod && q.m ? <span className="muted"> ({q.m})</span> : null}</p>
          <div className="opts">
            {q.o.map((o, j) => {
              const cls = i in ans ? (j === q.a ? 'right' : j === ans[i] ? 'wrong' : '') : '';
              return <button key={j} className={cls} onClick={() => pick(i, j)} aria-pressed={ans[i] === j}>{o}</button>;
            })}
          </div>
          {i in ans && <div className="why">{ans[i] === q.a ? 'Correct. ' : 'Not quite. '}{q.why}</div>}
        </div>
      ))}
      {done && (
        <div className="row">
          <span className="big">{score}/{qs.length}</span>
          <span className="muted">{score === qs.length ? 'Perfect score.' : 'Revisit the lessons for the ones you missed, then try again.'}</span>
          <button onClick={() => { setAns({}); setRound(round + 1); }}>Try again</button>
        </div>
      )}
    </div>
  );
}
