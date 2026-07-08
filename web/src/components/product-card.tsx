"use client";

import { useState } from "react";
import type { ProductCard as ProductCardData } from "@/lib/products";
import { colorToHex } from "@/lib/colors";
import { ProductGallery } from "@/components/product-gallery";

export function ProductCard({ product }: { product: ProductCardData }) {
  const [variantIndex, setVariantIndex] = useState(0);
  const [sizeIndex, setSizeIndex] = useState(0);
  const variant = product.variants[variantIndex];
  const hasColors = product.variants.length > 1;

  const linkProps = {
    href: variant.url,
    target: "_blank",
    rel: "noopener noreferrer",
  } as const;

  return (
    <div className="group/link flex flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.02] p-2 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] [@media(hover:hover)]:hover:-translate-y-1.5 [@media(hover:hover)]:hover:border-accent-brand/40 [@media(hover:hover)]:hover:shadow-[0_28px_60px_-15px_rgba(204,255,51,0.2)]">
      <a {...linkProps} className="relative block">
        <ProductGallery
          key={variant.id}
          images={variant.images}
          alt={product.name}
        />
        <span className="pointer-events-none absolute left-2 top-2 z-10 rounded-full bg-accent-brand px-2.5 py-1 text-[11px] font-bold text-black">
          {product.totalFeedbacks.toLocaleString("ru-RU")} отзывов
        </span>
      </a>
      <div className="p-2">
      <a {...linkProps}>
        <h3 className="mt-4 min-h-[44px] text-sm font-semibold leading-snug group-hover/link:text-accent-brand">
          {product.name}
        </h3>
      </a>
      <p className="mt-1 text-xs text-white/50">Рейтинг {variant.rating} / 5</p>

      {hasColors && (
        <div className="mt-3 flex flex-wrap gap-2">
          {product.variants.map((v, i) => (
            <button
              key={v.id}
              type="button"
              onClick={() => {
                setVariantIndex(i);
                setSizeIndex(0);
              }}
              aria-label={v.color ?? `Вариант ${i + 1}`}
              title={v.color ?? undefined}
              className={`flex items-center gap-1.5 rounded-full border px-2 py-1 text-[11px] font-medium transition-colors ${
                i === variantIndex
                  ? "border-accent-brand text-white"
                  : "border-white/15 text-white/50 hover:border-white/40"
              }`}
            >
              <span
                className="h-3 w-3 rounded-full ring-1 ring-white/30"
                style={{ backgroundColor: colorToHex(v.color) }}
              />
              {v.color ?? "цвет"}
            </button>
          ))}
        </div>
      )}

      {variant.sizes.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {variant.sizes.map((size, i) => (
            <button
              key={size.ru + (size.alt ?? "")}
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setSizeIndex(i);
              }}
              className={`rounded-md border px-2 py-1 text-[11px] font-medium transition-colors ${
                i === sizeIndex
                  ? "border-accent-brand text-white"
                  : "border-white/15 text-white/60 hover:border-white/40"
              }`}
            >
              {size.ru}
              {size.alt ? ` · ${size.alt}` : ""}
            </button>
          ))}
        </div>
      )}

      <a
        {...linkProps}
        className="mt-3 block pt-1 text-xl font-display text-accent-brand hover:underline"
      >
        {variant.price.toLocaleString("ru-RU")} ₽
      </a>
      </div>
    </div>
  );
}
