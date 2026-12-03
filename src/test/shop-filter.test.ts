import { describe, it, expect } from "vitest";
import { Product } from "../data/products";

function selectCatalogueProducts(products: Product[], selectedCategory: string | null): Product[] {
  if (selectedCategory) {
    return products.filter((p) => p.category === selectedCategory);
  }
  const featured = products.filter((p) => p.featured);
  return featured.length > 0 ? featured : products.slice(0, 6);
}

describe("Catalogue Trending & Category Selection", () => {
  const sampleProducts: Product[] = [
    { id: "1", name: "Clear Quartz Bracelet", price: 45, category: "Bracelets", description: "", image: "/1.webp", featured: true },
    { id: "2", name: "Amethyst Geode", price: 120, category: "Geodes", description: "", image: "/2.webp", featured: false },
    { id: "3", name: "Blue Agate Slice", price: 80, category: "Agate Slices", description: "", image: "/3.webp", featured: true },
  ];

  it("shows only featured/trending products on default catalogue view", () => {
    const result = selectCatalogueProducts(sampleProducts, null);
    expect(result.map((p) => p.id)).toEqual(["1", "3"]);
  });

  it("falls back to up to 6 products when none are marked featured", () => {
    const unfeatured = sampleProducts.map((p) => ({ ...p, featured: false }));
    const result = selectCatalogueProducts(unfeatured, null);
    expect(result).toHaveLength(3);
  });

  it("filters to the selected category from dropdown query param", () => {
    const result = selectCatalogueProducts(sampleProducts, "Geodes");
    expect(result.map((p) => p.id)).toEqual(["2"]);
  });
});
