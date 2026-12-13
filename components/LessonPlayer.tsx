'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { glo, setD, svg } from '@/lib/content';

/* Animated diagram with captions that stay in sync. Users can pause, step and jump. */
export default function LessonPlayer({ l, modName, idx, total }: { l: any; modName: string; idx: number; total: number }) {
  const dur: number = l.dur || 6;
  const html = useMemo(() => { setD(dur); return svg(l.d(), l.t); }, [l, dur]);
  const anim = l.c.length > 1;
  const fig = useRef<HTMLElement>(null);
  const [cur, setCur] = useState(0);
  const [playing, setPlaying] = useState(true);
  const el = () => fig.current?.querySelector('svg') as SVGSVGElement | null;

  useEffect(() => {
    const s = el(); if (!s) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { try { s.pauseAnimations(); s.setCurrentTime(l.c[0][0] * dur + 0.06); } catch {} setPlaying(false); } else setPlaying(true);
    setCur(0);
    let raf = 0, last = -1;
    const loop = () => {
      let t = 0; try { t = s.getCurrentTime(); } catch {}
      const fr = (t % dur) / dur; let i = 0;
      l.c.forEach((c: [number, string], j: number) => { if (fr >= c[0] - 0.0005) i = j; });
      if (i !== last) { last = i; setCur(i); }
      raf = requestAnimationFrame(loop);
    };
    loop();
    const vis = () => { try { document.hidden ? s.pauseAnimations() : (!reduce && s.unpauseAnimations()); } catch {} };
    document.addEventListener('visibilitychange', vis);
    return () => { cancelAnimationFrame(raf); document.removeEventListener('visibilitychange', vis); };
  }, [html, l, dur]);

  const seek = (j: number) => { try { el()?.setCurrentTime(l.c[j][0] * dur + 0.06); } catch {} };
  const toggle = () => { const s = el(); if (!s) return; try { playing ? s.pauseAnimations() : s.unpauseAnimations(); } catch {} setPlaying(!playing); };
  const step = (d: number) => { try { el()?.pauseAnimations(); } catch {} setPlaying(false); seek((cur + d + l.c.length) % l.c.length); };
  const replay = () => { seek(0); try { el()?.unpauseAnimations(); } catch {} setPlaying(true); };

  return (
    <div className="lesson">
      <div>
        <figure className="stage" ref={fig} dangerouslySetInnerHTML={{ __html: html }} />
        {anim && (
          <div className="ctl">
            <button onClick={toggle} aria-pressed={!playing}>{playing ? 'Pause' : 'Play'}</button>
            <button onClick={() => step(-1)} aria-label="Previous step">‹ Step</button>
            <button onClick={() => step(1)} aria-label="Next step">Step ›</button>
            <button onClick={replay}>Replay</button>
            <span className="muted">Tap a step to jump to it</span>
          </div>
        )}
        <ol className={'caps' + (anim ? '' : ' one')}>
          {l.c.map((c: [number, string], j: number) => (
            <li key={j} data-n={anim ? j + 1 : 'i'} className={anim && j === cur ? 'on' : ''} tabIndex={anim ? 0 : -1}
              onClick={() => anim && seek(j)} onKeyDown={(e) => { if (anim && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); seek(j); } }}>{c[1]}</li>
          ))}
        </ol>
        <p aria-live="polite" className="skip">{anim ? l.c[cur][1] : ''}</p>
      </div>
      <article>
        <p className="crumb">{modName} · lesson {idx + 1} of {total}</p>
        <h2>{l.t}</h2>
        {l.p.map((x: string, i: number) => <p key={i} dangerouslySetInnerHTML={{ __html: glo(x) }} />)}
        <div className="box key"><h3>In one line</h3><p>{l.k}</p></div>
        {l.cs && (
          <div className="box case">
            <div className="yr">{l.cs.y} · real case</div>
            <h3 dangerouslySetInnerHTML={{ __html: l.cs.t }} />
            <p dangerouslySetInnerHTML={{ __html: glo(l.cs.x) }} />
            <div className="src">Source: <a href={l.cs.s[1]} target="_blank" rel="noopener noreferrer">{l.cs.s[0]}</a></div>
          </div>
        )}
        {l.tr && (
          <div className="box try"><h3>Try it on your Mac</h3><ol>{l.tr.map((s: string, i: number) => <li key={i} dangerouslySetInnerHTML={{ __html: s }} />)}</ol></div>
        )}
      </article>
    </div>
  );
}
