'use client';
import { useEffect, useRef } from 'react';
import { LABS } from '@/lib/labs';
export default function Lab({ id }: { id: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { const el = ref.current; if (!el) return; el.innerHTML = ''; LABS[id](el); return () => { el.innerHTML = ''; }; }, [id]);
  return <div ref={ref} />;
}
