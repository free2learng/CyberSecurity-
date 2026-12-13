import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { mods, nSteps } from '@/lib/course';
import StepView from '@/components/StepView';

export function generateStaticParams() {
  return mods.flatMap((m: any) => Array.from({ length: nSteps(m) }, (_, i) => ({ mod: m.id, step: String(i + 1) })));
}
export const dynamicParams = false;

type P = { params: Promise<{ mod: string; step: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { mod, step } = await params;
  const m = mods.find((x: any) => x.id === mod); if (!m) return {};
  const i = Number(step) - 1, L = m.lessons.length;
  const t = i < L ? m.lessons[i].t : i === L ? m.lab.t : `${m.name} quiz`;
  return { title: t, description: i < L ? m.lessons[i].k : m.sum };
}
export default async function Page({ params }: P) {
  const { mod, step } = await params;
  if (!mods.some((m: any) => m.id === mod)) notFound();
  return <StepView modId={mod} step={Number(step)} />;
}
