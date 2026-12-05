import { describe, it, expect } from "vitest";
import { Product } from "../data/products";

function filterProductsByStone(products: Product[], selectedStone: string | null): Product[] {
  const tagged = products.filter((p) => Boolean(p.stone && p.stone.trim()));
  const active = selectedStone || tagged[0]?.stone?.trim() || "";
  if (!active) return [];
  return tagged.filter((p) => p.stone?.toLowerCase() === active.toLowerCase());
}

describe("Shop by Stone Filtering", () => {
  const sampleProducts: Product[] = [
    { id: "1", name: "Clear Quartz Bracelet", price: 45, category: "Bracelets", stone: "Clear Quartz", description: "", image: "/1.webp" },
    { id: "2", name: "Clear Quartz Pyramid", price: 65, category: "Gemstone Pyramids", stone: "Clear Quartz", description: "", image: "/2.webp" },
    { id: "3", name: "Amethyst Bowl", price: 120, category: "Bowl", stone: "Amethyst", description: "", image: "/3.webp" },
    { id: "4", name: "Unassigned Slice", price: 50, category: "Agate Slices", stone: "", description: "", image: "/4.webp" },
  ];

  it("groups multiple product categories under the same stone", () => {
    const result = filterProductsByStone(sampleProducts, "Clear Quartz");
    expect(result.map((p) => p.category)).toEqual(["Bracelets", "Gemstone Pyramids"]);
  });

  it("matches stone names case-insensitively", () => {
    const result = filterProductsByStone(sampleProducts, "amethyst");
    expect(result.map((p) => p.id)).toEqual(["3"]);
  });

  it("defaults to the first available stone when none is selected", () => {
    const result = filterProductsByStone(sampleProducts, null);
    expect(result.map((p) => p.id)).toEqual(["1", "2"]);
  });
});
