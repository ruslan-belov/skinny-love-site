"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import { allProducts, categories, productsByCategory } from "@/lib/products";

export function CatalogSection() {
  const [active, setActive] = useState(categories[0]);

  return (
    <Tabs value={active} onValueChange={(v) => setActive(v as string)}>
      <TabsList
        variant="line"
        className="mb-10 flex h-auto! w-full flex-wrap justify-start gap-2 bg-transparent p-0"
      >
        {categories.map((category) => {
          const count = allProducts.filter((p) => p.category === category).length;
          return (
            <TabsTrigger
              key={category}
              value={category}
              className="rounded-full border border-white/15 bg-white/[0.03] px-4.5 py-2.5 text-xs font-bold uppercase tracking-wide text-white/70 transition-all data-active:border-accent-brand data-active:bg-accent-brand data-active:text-black data-active:shadow-[0_8px_20px_rgba(204,255,51,0.25)]"
            >
              {category}
              <span className="ml-1.5 opacity-60">{count}</span>
            </TabsTrigger>
          );
        })}
      </TabsList>

      {categories.map((category) => (
        <TabsContent key={category} value={category}>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {productsByCategory(category).map((product, i) => (
              <Reveal key={product.id} delay={(i % 4) * 0.08}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </TabsContent>
      ))}
    </Tabs>
  );
}
