import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { mods } from '@/lib/course';
import ModuleOverview from '@/components/ModuleOverview';

export function generateStaticParams() { return mods.map((m: any) => ({ mod: m.id })); }
export const dynamicParams = false;
type P = { params: Promise<{ mod: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { mod } = await params; const m = mods.find((x: any) => x.id === mod);
  return m ? { title: m.name, description: m.sum } : {};
}
export default async function Page({ params }: P) {
  const { mod } = await params;
  if (!mods.some((m: any) => m.id === mod)) notFound();
  return <ModuleOverview modId={mod} />;
}
