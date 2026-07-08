import { cn } from "@/lib/utils";

const LINKS = [
  {
    href: "https://www.instagram.com/skinny_love.ru/",
    label: "Instagram",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    href: "https://www.tiktok.com/@skinny_love.ru",
    label: "TikTok",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M16.6 3c.4 2.2 1.8 3.7 4.2 3.9v3.1c-1.5.1-2.9-.4-4.2-1.3v6.4c0 3.3-2.7 5.9-6 5.9s-6-2.6-6-5.9 2.7-5.9 6-5.9c.3 0 .7 0 1 .1v3.2c-.3-.1-.6-.2-1-.2-1.5 0-2.7 1.2-2.7 2.8s1.2 2.8 2.7 2.8 2.8-1.2 2.8-2.8V3h3.2z" />
      </svg>
    ),
  },
  {
    href: "https://t.me/SkinnyLovebrand",
    label: "Telegram",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M21.5 3.5 2.7 10.9c-1.1.5-1.1 1.1-.2 1.4l4.8 1.5 1.9 5.7c.2.6.4.8.9.8.4 0 .6-.2.9-.5l2.1-2 4.3 3.2c.8.4 1.3.2 1.5-.7l2.8-13.2c.3-1.2-.4-1.7-1.2-1.4zm-4.6 3.2-8.5 7.7-.3 3-1.5-4.6 9.6-6.5c.4-.3.9-.1.7.4z" />
      </svg>
    ),
  },
];

export function SocialLinks({
  className = "",
  iconClassName = "",
}: {
  className?: string;
  iconClassName?: string;
}) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      {LINKS.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={link.label}
          className={cn(
            "flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-accent-brand hover:text-accent-brand",
            iconClassName
          )}
        >
          <span className="h-4 w-4">{link.icon}</span>
        </a>
      ))}
    </div>
  );
}

export function FloatingSocialLinks() {
  return (
    <div className="fixed right-2 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-2 md:right-4 md:flex md:gap-3">
      {LINKS.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={link.label}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/70 text-white/70 backdrop-blur-md transition-all hover:-translate-x-1 hover:border-accent-brand hover:text-accent-brand md:h-10 md:w-10"
        >
          <span className="h-3.5 w-3.5 md:h-4.5 md:w-4.5">{link.icon}</span>
        </a>
      ))}
    </div>
  );
}
