'use client';
import { useMemo, useState } from 'react';
import { G, gt } from '@/lib/content';
export default function Glossary() {
  const [q, setQ] = useState('');
  const keys = useMemo(() => Object.keys(G).sort((a, b) => gt(a).localeCompare(gt(b))), []);
  const f = q.trim().toLowerCase();
  const list = keys.filter((k) => !f || k.includes(f) || G[k].toLowerCase().includes(f));
  return (
    <div className="labhead">
      <p className="crumb">Reference</p>
      <h2>Glossary</h2>
      <label htmlFor="glo-q" className="muted">Search {keys.length} terms</label>
      <input type="text" id="glo-q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. hash, port, phishing" autoComplete="off" style={{ maxWidth: 520 }} />
      <dl className="glo-list">
        {list.map((k) => (<div key={k}><dt>{gt(k)}</dt><dd>{G[k]}</dd></div>))}
        {!list.length && <dd>No matching terms.</dd>}
      </dl>
    </div>
  );
}
