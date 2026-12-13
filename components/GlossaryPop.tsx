'use client';
import { useEffect, useRef } from 'react';
import { G, gt } from '@/lib/content';

/* Shows a definition when a dotted glossary word is tapped. */
export default function GlossaryPop() {
  const pop = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const hide = () => { if (pop.current) pop.current.style.display = 'none'; };
    const onClick = (e: MouseEvent) => {
      const t = (e.target as HTMLElement).closest('.gl') as HTMLElement | null;
      const p = pop.current; if (!p) return;
      if (!t) { if (!p.contains(e.target as Node)) hide(); return; }
      const k = t.dataset.k || '';
      p.replaceChildren();
      const b = document.createElement('b'); b.textContent = gt(k); p.append(b, document.createTextNode(G[k] || ''));
      p.style.display = 'block';
      const r = t.getBoundingClientRect(); const w = p.offsetWidth;
      let x = r.left + window.scrollX; x = Math.min(x, window.scrollX + document.documentElement.clientWidth - w - 16); x = Math.max(16, x);
      p.style.left = x + 'px'; p.style.top = r.bottom + window.scrollY + 8 + 'px';
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') hide(); };
    document.addEventListener('click', onClick); document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('click', onClick); document.removeEventListener('keydown', onKey); };
  }, []);
  return <div className="pop" ref={pop} role="tooltip" />;
}
