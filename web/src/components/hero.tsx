"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const EASE = [0.32, 0.72, 0, 1] as const;

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-white/10 px-6 pb-20 pt-20 md:px-12 md:pb-28 md:pt-28">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-20 top-0 h-[28rem] w-[28rem] rounded-full bg-accent-brand/10 blur-[140px]" />
        <div className="absolute bottom-0 right-0 h-[28rem] w-[28rem] rounded-full bg-white/[0.04] blur-[140px]" />
      </div>

      <span className="relative z-10 mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-accent-brand">
        <span className="h-1.5 w-1.5 rounded-full bg-accent-brand" />
        Официальный сайт бренда
      </span>

      {/* Broken-grid on desktop: massive type bleeds behind a tilted, offset
          image card. On mobile the tilt/overlap is dropped — the image sits
          centered in normal flow below the headline instead, so nothing
          collides with the text or creates dead touch targets. */}
      <div className="relative">
        <motion.h1
          initial={{ opacity: 0, y: 40, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.9, ease: EASE }}
          className="relative z-0 select-none font-display text-[19vw] font-black uppercase leading-[0.78] tracking-tight md:text-[10.5vw]"
        >
          Skinny
          <br />
          <span className="text-accent-brand">Love</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: EASE, delay: 0.2 }}
          className="relative z-10 mx-auto mt-8 aspect-square w-[55vw] max-w-[220px] md:absolute md:right-[2%] md:top-1/2 md:z-10 md:mx-0 md:mt-0 md:w-[20vw] md:max-w-[320px] md:-translate-y-1/2"
        >
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative h-full w-full rounded-[2rem] border border-white/10 bg-white/[0.03] p-2 md:rotate-[-4deg]"
          >
            <div className="relative h-full w-full overflow-hidden rounded-[calc(2rem-0.5rem)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.15),0_30px_70px_-15px_rgba(204,255,51,0.25)]">
              <Image
                src="/skinny-love-logo.png"
                alt="Логотип Skinny Love"
                fill
                className="object-cover"
                priority
              />
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: EASE, delay: 0.35 }}
        className="relative z-10 mt-10 flex flex-col items-start gap-9 md:mt-14 md:flex-row md:items-end md:justify-between"
      >
        <p className="max-w-md text-lg leading-relaxed text-white/55">
          Женственная одежда и стильные вещи для уверенных образов на каждый
          день, съемок, танцев и красивых выходов.
        </p>
        <div className="flex flex-wrap gap-4">
          <MagneticButton href="#catalog" variant="primary">
            Смотреть каталог
          </MagneticButton>
          <MagneticButton
            href="https://www.wildberries.ru/brands/skinny-love"
            variant="ghost"
            external
          >
            Wildberries
          </MagneticButton>
        </div>
      </motion.div>
    </section>
  );
}

function MagneticButton({
  href,
  children,
  variant,
  external,
}: {
  href: string;
  children: React.ReactNode;
  variant: "primary" | "ghost";
  external?: boolean;
}) {
  const base =
    "group/btn relative inline-flex items-center gap-3 overflow-hidden rounded-full py-3.5 pl-7 pr-2 text-sm font-bold uppercase tracking-wide transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98]";
  const variantClass =
    variant === "primary"
      ? "bg-white text-black"
      : "border border-white/15 text-white hover:border-accent-brand";

  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener" } : {})}
      className={`${base} ${variantClass}`}
    >
      {children}
      <span
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-px group-hover/btn:scale-105 ${
          variant === "primary" ? "bg-black/10" : "bg-white/10"
        }`}
      >
        →
      </span>
    </a>
  );
}
