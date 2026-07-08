"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";

const STORAGE_KEY = "skinny-love-cookie-consent";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function getSnapshot() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function getServerSnapshot() {
  return "accepted";
}

export function CookieConsent() {
  const consent = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const visible = consent !== "accepted";

  const accept = () => {
    try {
      localStorage.setItem(STORAGE_KEY, "accepted");
    } catch {}
    window.dispatchEvent(new StorageEvent("storage"));
  };

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-black/95 px-6 py-5 backdrop-blur-md md:px-12">
      <div className="mx-auto flex max-w-5xl flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
        <p className="text-sm text-white/70">
          Мы используем файлы cookie и аналогичные технологии для корректной
          работы сайта и веб-аналитики. Продолжая использовать сайт, вы
          соглашаетесь с их использованием в соответствии с{" "}
          <Link
            href="/privacy"
            className="text-accent-brand underline underline-offset-2"
          >
            политикой конфиденциальности
          </Link>
          .
        </p>
        <button
          type="button"
          onClick={accept}
          className="shrink-0 rounded-full bg-white px-6 py-2.5 text-sm font-bold uppercase tracking-wide text-black transition-transform hover:-translate-y-0.5"
        >
          Хорошо
        </button>
      </div>
    </div>
  );
}
