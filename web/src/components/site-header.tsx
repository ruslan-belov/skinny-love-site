"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { SocialLinks } from "@/components/social-links";

const LINKS = [
  { href: "/#about", label: "О бренде" },
  { href: "/#catalog", label: "Каталог" },
  { href: "/guide", label: "Гид" },
  { href: "/#contact", label: "Контакты" },
  { href: "/privacy", label: "Политика" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="sticky top-0 z-40 flex justify-center px-4 pt-4 md:px-0">
      <header
        className={`flex w-full max-w-5xl items-center justify-between gap-6 rounded-full border border-white/10 bg-black/70 px-5 py-2.5 backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] md:px-7 md:py-3 ${
          scrolled ? "shadow-[0_20px_50px_-15px_rgba(0,0,0,0.6)]" : ""
        }`}
      >
        <Link href="/" className="flex items-center gap-2.5 font-display text-base">
          <Image
            src="/skinny-love-logo.png"
            alt="Логотип Skinny Love"
            width={32}
            height={32}
            className="rounded-full ring-2 ring-accent-brand"
          />
          <span className="hidden sm:inline">SKINNY LOVE</span>
        </Link>

        <nav className="hidden items-center gap-7 text-xs font-semibold uppercase tracking-wide text-white/70 md:flex">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative transition-colors hover:text-white after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-accent-brand after:transition-all hover:after:w-full"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1 md:hidden">
          <SocialLinks className="gap-1.5" iconClassName="h-7 w-7" />

          <Sheet>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-white"
                  aria-label="Открыть меню"
                />
              }
            >
              <Menu />
            </SheetTrigger>
            <SheetContent side="right" className="border-white/10 bg-black">
              <SheetTitle className="px-4 pt-4 font-display text-white">
                Меню
              </SheetTitle>
              <nav className="flex flex-col gap-6 p-6 text-xl font-semibold uppercase text-white">
                {LINKS.map((link) => (
                  <SheetClose
                    key={link.href}
                    nativeButton={false}
                    render={<Link href={link.href} />}
                  >
                    {link.label}
                  </SheetClose>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </header>
    </div>
  );
}
