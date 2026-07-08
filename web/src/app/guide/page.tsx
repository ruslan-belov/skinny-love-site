import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Reveal } from "@/components/reveal";
import { guides } from "@/data/guides";

export const metadata: Metadata = {
  title: "Гид по стилю и уходу",
  description:
    "Советы Skinny Love: как выбрать танцевальную одежду, тренды Coquette и уход за эластичными тканями.",
};

export default function GuideIndexPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-6 py-24 md:px-12 md:py-32">
        <Reveal>
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-accent-brand">
            Гид Skinny Love
          </span>
          <h1 className="font-display text-4xl font-bold uppercase leading-[0.95] tracking-tight md:text-6xl">
            Стиль и уход
          </h1>
        </Reveal>
        <div className="mt-14 space-y-4">
          {guides.map((guide, i) => (
            <Reveal key={guide.slug} delay={i * 0.08}>
              <Link
                href={`/guide/${guide.slug}`}
                className="group/card block rounded-[1.75rem] border border-white/10 bg-white/[0.02] p-2 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:border-accent-brand/40 hover:shadow-[0_28px_60px_-15px_rgba(204,255,51,0.2)]"
              >
                <div className="rounded-[calc(1.75rem-0.5rem)] p-6 md:p-7">
                  <p className="text-xs font-bold uppercase tracking-wide text-accent-brand">
                    {guide.category}
                  </p>
                  <h2 className="mt-2 font-display text-xl font-bold transition-colors group-hover/card:text-accent-brand md:text-2xl">
                    {guide.title}
                  </h2>
                  <p className="mt-2 max-w-[52ch] text-white/55">
                    {guide.description}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
