import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Условия использования",
  description: "Условия использования официального сайта Skinny Love.",
};

export default function TermsPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-6 py-24 md:px-12 md:py-32">
        <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-accent-brand">
          Дата вступления в силу: 1 июля 2026
        </span>
        <h1 className="font-display text-4xl font-bold uppercase leading-[0.95] tracking-tight md:text-6xl">
          Условия использования
        </h1>
        <div className="mt-12 space-y-8 leading-relaxed text-white/60">
          <p>
            Эти условия регулируют использование официального сайта бренда
            Skinny Love.
          </p>

          <section>
            <h2 className="mb-2 font-display text-xl font-bold text-white">
              Реквизиты
            </h2>
            <p>
              Сайт и бренд Skinny Love представляет ИП Алексеева Евгения
              Игоревна, ИНН 632141463145, ОГРНИП 316774600531450.
            </p>
          </section>

          <section>
            <h2 className="mb-2 font-display text-xl font-bold text-white">
              Использование сайта
            </h2>
            <p>
              Вы можете использовать сайт в законных личных или деловых
              целях. Запрещено нарушать работу сайта, пытаться получить
              несанкционированный доступ или использовать сайт во вред бренду
              и посетителям.
            </p>
          </section>

          <section>
            <h2 className="mb-2 font-display text-xl font-bold text-white">
              Материалы бренда
            </h2>
            <p>
              Названия, тексты, изображения, дизайн и другие материалы на
              сайте принадлежат Skinny Love или используются с разрешения.
              Коммерческое копирование материалов без письменного согласия
              запрещено.
            </p>
          </section>

          <section>
            <h2 className="mb-2 font-display text-xl font-bold text-white">
              Информация о товарах
            </h2>
            <p>
              Мы стремимся поддерживать актуальность информации, но детали
              могут меняться. Наличие, цены, доставка и оформление заказа на
              Wildberries регулируются правилами маркетплейса.
            </p>
          </section>

          <section>
            <h2 className="mb-2 font-display text-xl font-bold text-white">
              Внешние ссылки
            </h2>
            <p>
              Сайт может содержать ссылки на сторонние сайты и маркетплейсы.
              Skinny Love не отвечает за содержание, правила и работу
              внешних ресурсов.
            </p>
          </section>

          <section>
            <h2 className="mb-2 font-display text-xl font-bold text-white">
              Ограничение ответственности
            </h2>
            <p>
              Сайт предоставляется в текущем виде. Skinny Love не несет
              ответственности за косвенные убытки, связанные с использованием
              сайта, в пределах, разрешенных законом.
            </p>
          </section>

          <section>
            <h2 className="mb-2 font-display text-xl font-bold text-white">
              Контакты
            </h2>
            <p>
              По вопросам условий использования пишите на{" "}
              <a
                href="mailto:e.borovik13@yandex.ru"
                className="text-accent-brand hover:underline"
              >
                e.borovik13@yandex.ru
              </a>
              .
            </p>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
