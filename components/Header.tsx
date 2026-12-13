'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { mods, nSteps, seenIn, totalSteps } from '@/lib/course';
import { load } from '@/lib/progress';

export default function Header() {
  const path = usePathname() || '/';
  const [v, setV] = useState<Record<string, 1>>({});
  const nav = useRef<HTMLElement>(null);
  useEffect(() => {
    const f = () => setV(load().v);
    f(); window.addEventListener('cf-progress', f); window.addEventListener('storage', f);
    return () => { window.removeEventListener('cf-progress', f); window.removeEventListener('storage', f); };
  }, []);
  const cur = path.startsWith('/learn/') ? path.split('/')[2] : '';
  useEffect(() => { nav.current?.querySelector('[aria-current]')?.scrollIntoView?.({ block: 'nearest', inline: 'nearest' }); }, [cur]);
  const done = mods.reduce((a: number, m: any) => a + seenIn(m, v), 0);
  const pc = Math.round((done / totalSteps) * 100);
  return (
    <header className="band top">
      <a className="skip" href="#main">Skip to content</a>
      <div className="wrap">
        <div className="hd">
          <h1><Link href="/">Cyber foundations</Link></h1>
          <div className="hdr">
            <div className="prog"><span>{pc}%</span> complete<div className="bar"><i style={{ width: pc + '%' }} /></div></div>
            <nav className="top-links" aria-label="Site"><Link href="/glossary">Glossary</Link><Link href="/review">Review quiz</Link></nav>
          </div>
        </div>
        <nav className="mods scroll" ref={nav} aria-label="Modules">
          {mods.map((m: any) => (
            <Link key={m.id} href={`/learn/${m.id}/1`} aria-current={m.id === cur ? 'page' : undefined}>
              {m.name}<small><i style={{ width: Math.round((seenIn(m, v) / nSteps(m)) * 100) + '%' }} /></small>
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
