import Link from "next/link";
import { SocialLinks } from "@/components/social-links";

export function SiteFooter() {
  return (
    <footer className="mt-auto flex flex-col gap-6 border-t border-white/10 px-6 py-10 text-sm text-white/50 md:flex-row md:items-center md:justify-between md:px-12 md:py-12">
      <span>
        &copy; 2026 Skinny Love. Все права защищены. ИП Алексеева Е.И., ИНН
        632141463145.
      </span>
      <div className="flex flex-wrap items-center gap-6">
        <span className="flex gap-6">
          <Link href="/privacy" className="hover:text-white">
            Политика конфиденциальности
          </Link>
          <Link href="/terms" className="hover:text-white">
            Условия использования
          </Link>
        </span>
        <SocialLinks />
      </div>
    </footer>
  );
}
