import { SiteHeader } from "@/components/site-header";
import { Marquee } from "@/components/marquee";
import { Hero } from "@/components/hero";
import { Reveal } from "@/components/reveal";
import { CatalogSection } from "@/components/catalog-section";
import { SiteFooter } from "@/components/site-footer";
import { allProducts } from "@/lib/products";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <Marquee />
      <main>
        <Hero />

        <section
          id="about"
          className="border-b border-white/10 px-6 py-28 md:px-12 md:py-40"
        >
          <div>
            <Reveal>
              <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-accent-brand">
                О бренде
              </span>
              <h2 className="max-w-2xl font-display text-3xl font-bold uppercase leading-[0.95] tracking-tight md:text-6xl">
                Skinny Love создает выразительные вещи для современного
                гардероба
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-14 grid gap-10 md:grid-cols-2">
                <p className="max-w-[38ch] text-lg leading-relaxed text-white/55">
                  Skinny Love — это бренд одежды и lifestyle-товаров с
                  акцентом на посадку, визуальный образ и удобство в
                  повседневной носке.
                </p>
                <p className="max-w-[38ch] text-lg leading-relaxed text-white/55">
                  На этом сайте собран полный каталог Skinny Love по
                  категориям, контакты, политика конфиденциальности и ссылки
                  на актуальные товары бренда на Wildberries.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        <section
          id="catalog"
          className="border-b border-white/10 bg-white/[0.02] px-6 py-24 md:px-12"
        >
          <div>
            <Reveal>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-accent-brand">
                Каталог · {allProducts.length} моделей
              </p>
              <h2 className="max-w-2xl font-display text-3xl font-bold uppercase leading-tight md:text-5xl">
                Все модели по категориям
              </h2>
            </Reveal>
            <div className="mt-10">
              <CatalogSection />
            </div>
            <p className="mt-10 max-w-2xl text-sm text-white/40">
              Данные каталога основаны на карточках Skinny Love на
              Wildberries. Цены, наличие, рейтинг и условия покупки могут
              меняться на стороне маркетплейса.{" "}
              <a
                href="https://www.wildberries.ru/brands/skinny-love"
                target="_blank"
                rel="noopener"
                className="text-accent-brand hover:underline"
              >
                Открыть страницу бренда на Wildberries
              </a>
            </p>
          </div>
        </section>

        <section
          id="contact"
          className="scroll-mt-24 px-6 py-28 md:px-12 md:py-40"
        >
          <div className="grid gap-14 md:grid-cols-2 md:items-center">
            <Reveal>
              <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-accent-brand">
                Контакты
              </span>
              <h2 className="font-display text-3xl font-bold uppercase leading-[0.95] tracking-tight md:text-6xl">
                Связь с брендом
              </h2>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-white/55">
                По вопросам товаров, сотрудничества, рекламы или обработки
                персональных данных напишите команде Skinny Love.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              {/* Double-bezel: outer shell + inner glass core */}
              <div className="rounded-[2rem] border border-accent-brand/20 bg-accent-brand/5 p-2.5 shadow-[0_30px_70px_-20px_rgba(204,255,51,0.15)]">
                <div className="rounded-[calc(2rem-0.625rem)] bg-white p-9 text-black shadow-[inset_0_1px_1px_rgba(255,255,255,0.5)]">
                  <a
                    href="mailto:e.borovik13@yandex.ru"
                    className="block text-xl font-bold hover:underline"
                  >
                    e.borovik13@yandex.ru
                  </a>
                  <a
                    href="tel:+79163103330"
                    className="mt-3 block text-xl font-bold hover:underline"
                  >
                    +7 916 310-33-30
                  </a>
                  <p className="mt-3 text-black/50">skinny-love.ru</p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
