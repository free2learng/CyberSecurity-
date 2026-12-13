'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { mods, nSteps, seenIn, stepHref } from '@/lib/course';
import { load, save, type Progress } from '@/lib/progress';

export default function Home() {
  const [p, setP] = useState<Progress>({ v: {}, q: {}, r: null });
  const [armed, setArmed] = useState(false);
  useEffect(() => { setP(load()); }, []);
  const started = Object.keys(p.v).length > 0;
  let cont = stepHref(0, 0);
  outer: for (let i = 0; i < mods.length; i++) for (let s = 0; s < nSteps(mods[i]); s++) if (!p.v[`${mods[i].id}-${s + 1}`]) { cont = stepHref(i, s); break outer; }
  return (
    <div className="home">
      <div className="intro">
        <div>
          <h2>Learn the core of cybersecurity, one picture at a time</h2>
          <p className="lead">Nine modules take you from how packets move to how real attacks unfold and how defenders respond. Every lesson pairs an animated diagram with plain-language steps, a real incident and something to try yourself. No prior knowledge needed.</p>
          <div className="row">
            <Link className="btn pri" href={cont}>{started ? 'Continue where you left off' : 'Start module 1'}</Link>
            <Link className="btn" href="/review">Mixed review quiz</Link>
          </div>
        </div>
        <div className="how">
          <div><b>Watch</b>Each diagram plays step by step. Pause it, step through it or tap any caption to jump there.</div>
          <div><b>Read</b>Short explanations, with dotted words you can tap for a definition.</div>
          <div><b>Do</b>Each module ends with a hands-on lab and a quiz. Everything works on a phone.</div>
        </div>
      </div>
      <div className="mgrid">
        {mods.map((m: any, i: number) => {
          const s = seenIn(m, p.v), q = p.q[m.id];
          return (
            <Link key={m.id} className="mcard" href={`/learn/${m.id}`}>
              <h3>{m.name}</h3><p>{m.sum}</p>
              <div className="bar"><i style={{ width: Math.round((s / nSteps(m)) * 100) + '%' }} /></div>
              <div className="meta"><span>{m.lessons.length} lessons · lab · quiz</span><span>{q == null ? 'Quiz not taken' : `Quiz ${q}/${m.quiz.length}`}</span></div>
            </Link>
          );
        })}
      </div>
      <div className="box fresh" style={{ marginTop: 22 }}>
        <h3>Up to date as of December 2026</h3>
        <ul>
          <li>Web module uses the <a href="https://top10.owasp.org/2025/">OWASP Top 10:2025</a>.</li>
          <li>Password advice follows <a href="https://pages.nist.gov/800-63-4/sp800-63b/passwords">NIST SP 800-63B-4</a> (2025): length over complexity, no forced resets.</li>
          <li>Incident response reflects <a href="https://csrc.nist.gov/pubs/sp/800/61/r3/final">NIST SP 800-61 Rev. 3</a> (April 2025).</li>
          <li>Crack-time estimates use 2025 hashcat benchmarks and the <a href="https://www.hivesystems.com/blog/are-your-passwords-in-the-green-2025">Hive Systems 2025 password table</a>.</li>
          <li>Ireland&apos;s NIS2 status reflects the National Cyber Security Bill 2026, published on 11 December 2026.</li>
        </ul>
      </div>
      <div className="row" style={{ marginTop: 16 }}>
        <button onClick={() => { if (!armed) { setArmed(true); return; } const e: Progress = { v: {}, q: {}, r: null }; save(e); setP(e); setArmed(false); }}>
          {armed ? 'Click again to confirm' : 'Reset my progress'}
        </button>
        {armed && <span className="muted">This clears lesson progress and quiz scores in this browser.</span>}
      </div>
    </div>
  );
}
