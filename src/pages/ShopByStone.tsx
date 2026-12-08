import { useSearchParams } from "react-router-dom";
import { useProducts } from "@/contexts/ProductsContext";
import ProductCard from "@/components/ProductCard";
import { ProductCardSkeleton } from "@/components/Skeleton";
import SEO from "@/components/SEO";

export default function ShopByStone() {
  const { products, stones, isLoading } = useProducts();
  const [searchParams] = useSearchParams();
  const selectedStone = searchParams.get("stone");

  const stoneTaggedProducts = products.filter((p) => Boolean(p.stone && p.stone.trim()));
  const activeStoneNames = Array.from(
    new Set([
      ...stones.filter((s) => stoneTaggedProducts.some((p) => p.stone?.toLowerCase() === s.toLowerCase())),
      ...stoneTaggedProducts.map((p) => p.stone!.trim()),
    ])
  );
  const active = selectedStone || activeStoneNames[0] || "";

  const filtered = active
    ? stoneTaggedProducts.filter((p) => p.stone?.toLowerCase() === active.toLowerCase())
    : [];

  return (
    <div className="min-h-screen pt-24 pb-16">
      <SEO
        title={active ? `${active} — Shop by Stone` : "Shop by Stone"}
        description="Explore LUNÉVIA's natural gemstone collection by stone type — bracelets, pyramids, bowls, and carvings crafted from each mineral."
        schema={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: active ? `LUNÉVIA — ${active}` : "LUNÉVIA — Shop by Stone",
          description: "Natural gemstone products grouped by stone type.",
          hasPart: filtered.map((p) => ({
            "@type": "Product",
            name: p.name,
            category: p.category,
            image: p.image,
            description: p.description,
          })),
        }}
      />
      <div className="container mx-auto px-5 md:px-6">
        <div className="text-center mb-8 md:mb-12">
          <p className="text-xs tracking-[0.2em] md:tracking-[0.3em] uppercase text-gold font-body mb-2 md:mb-3">
            Shop by Stone
          </p>
          <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-light">
            {active || "Minerals & Crystals"}
          </h1>
          <div className="w-12 h-px bg-gold mx-auto mt-3 md:mt-4" />
        </div>

        {isLoading && products.length === 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 6 }).map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-muted-foreground font-body">
              {active ? `No products found for ${active} yet.` : "No stone categories available yet."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
