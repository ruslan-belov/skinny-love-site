import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Reveal } from "@/components/reveal";
import { guides } from "@/data/guides";

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = guides.find((g) => g.slug === slug);
  if (!guide) return {};
  return {
    title: guide.title,
    description: guide.description,
  };
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = guides.find((g) => g.slug === slug);
  if (!guide) notFound();

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-6 py-24 md:px-12 md:py-32">
        <Reveal>
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-accent-brand">
            {guide.category}
          </span>
          <h1 className="font-display text-3xl font-bold uppercase leading-[0.95] tracking-tight md:text-6xl">
            {guide.title}
          </h1>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-12 space-y-6 text-lg leading-relaxed text-white/60">
            {guide.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="mt-14 flex flex-wrap gap-4">
            <Link
              href="/#catalog"
              className="group/btn relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-white py-3.5 pl-7 pr-2 text-sm font-bold uppercase tracking-wide text-black transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98]"
            >
              Смотреть каталог
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-black/10 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-px group-hover/btn:scale-105">
                →
              </span>
            </Link>
            <Link
              href="/guide"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-3.5 text-sm font-bold uppercase tracking-wide transition-colors hover:border-accent-brand hover:text-accent-brand"
            >
              Все статьи гида
            </Link>
          </div>
        </Reveal>
      </main>
      <SiteFooter />
    </>
  );
}
