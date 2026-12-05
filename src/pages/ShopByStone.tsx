import { useSearchParams } from "react-router-dom";
import { useProducts } from "@/contexts/ProductsContext";
import ProductCard from "@/components/ProductCard";
import { ProductCardSkeleton } from "@/components/Skeleton";
import SEO from "@/components/SEO";

export default function ShopByStone() {
  const { products, stones, isLoading } = useProducts();
  const [searchParams, setSearchParams] = useSearchParams();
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

  const handleStoneSelect = (stoneName: string) => {
    setSearchParams({ stone: stoneName });
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      <SEO
        title={selectedStone ? `${selectedStone} — Shop by Stone` : "Shop by Stone"}
        description="Explore LUNÉVIA's natural gemstone collection by stone type — bracelets, pyramids, bowls, and carvings crafted from each mineral."
        schema={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: selectedStone ? `LUNÉVIA — ${selectedStone}` : "LUNÉVIA — Shop by Stone",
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
            Minerals &amp; Crystals
          </p>
          <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-light">Shop by Stone</h1>
          <div className="w-12 h-px bg-gold mx-auto mt-3 md:mt-4" />
        </div>

        {/* Stone Filter Tabs */}
        {activeStoneNames.length > 0 && (
          <div className="flex md:flex-wrap items-center md:justify-center gap-2.5 md:gap-3 mb-8 md:mb-12 overflow-x-auto scrollbar-none pb-2 pt-1 -mx-5 px-5 md:mx-0 md:px-0">
            {activeStoneNames.map((stoneName) => (
              <button
                key={stoneName}
                onClick={() => handleStoneSelect(stoneName)}
                className={`min-h-[44px] px-5 py-2.5 text-xs tracking-[0.15em] uppercase font-body border rounded-sm transition-all duration-300 flex-shrink-0 flex items-center justify-center cursor-pointer ${
                  active.toLowerCase() === stoneName.toLowerCase()
                    ? "border-gold text-gold bg-gold/15 font-medium shadow-sm"
                    : "border-border/80 text-[#B5B5C0] hover:border-gold/50 hover:text-foreground"
                }`}
              >
                {stoneName}
              </button>
            ))}
          </div>
        )}

        {isLoading && products.length === 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 6 }).map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 space-y-4">
            <p className="text-muted-foreground font-body">
              {active ? `No products found for ${active} yet.` : "No stone categories available yet."}
            </p>
            {active && activeStoneNames[0] && active !== activeStoneNames[0] && (
              <button
                onClick={() => handleStoneSelect(activeStoneNames[0])}
                className="px-5 py-2 border border-gold text-gold text-xs uppercase tracking-[0.15em] font-body hover:bg-gold/10 transition-colors cursor-pointer"
              >
                View {activeStoneNames[0]}
              </button>
            )}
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
