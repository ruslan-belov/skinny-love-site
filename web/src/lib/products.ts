import products from "@/data/products.json";

export type ProductSize = {
  ru: string;
  alt: string | null;
};

export type ProductVariant = {
  id: number;
  color: string | null;
  rating: number;
  feedbacks: number;
  price: number;
  sizes: ProductSize[];
  images: string[];
  url: string;
};

export type ProductCard = {
  id: number;
  name: string;
  subjectId: number;
  category: string;
  totalFeedbacks: number;
  variants: ProductVariant[];
};

export const allProducts = products as ProductCard[];

export const categories = Array.from(
  new Set(allProducts.map((p) => p.category))
).sort((a, b) => {
  const countA = allProducts.filter((p) => p.category === a).length;
  const countB = allProducts.filter((p) => p.category === b).length;
  return countB - countA;
});

export function productsByCategory(category: string): ProductCard[] {
  return allProducts
    .filter((p) => p.category === category)
    .sort((a, b) => b.totalFeedbacks - a.totalFeedbacks);
}
