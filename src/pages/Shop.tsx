import { useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useProducts } from "@/contexts/ProductsContext";
import ProductCard from "@/components/ProductCard";
import { ProductCardSkeleton } from "@/components/Skeleton";
import SEO from "@/components/SEO";

const TRENDING_TAB = "Trending Products";

export default function Shop() {
  const { products, isLoading } = useProducts();
  const [searchParams] = useSearchParams();
  const selectedCategory = searchParams.get("category");
  const active = selectedCategory || TRENDING_TAB;

  useEffect(() => {
    const lastId = sessionStorage.getItem("lunevia_last_product_id");
    if (lastId) {
      const timer = setTimeout(() => {
        const el = document.getElementById(`product-card-${lastId}`);
        if (el) {
          el.scrollIntoView({ block: "center", behavior: "instant" });
        } else {
          const savedY = sessionStorage.getItem("lunevia_scroll_/shop");
          if (savedY) {
            window.scrollTo({ top: Number(savedY), behavior: "instant" });
          }
        }
        sessionStorage.removeItem("lunevia_last_product_id");
      }, 50);
      return () => clearTimeout(timer);
    }
  }, []);

  const featuredProducts = products.filter((p) => p.featured);
  const trendingProducts = featuredProducts.length > 0 ? featuredProducts : products.slice(0, 6);
  const filtered = active === TRENDING_TAB
    ? trendingProducts
    : products.filter((p) => p.category === active);

  return (
    <div className="min-h-screen pt-24 pb-16">
      <SEO
        title={selectedCategory ? `${selectedCategory} — Catalogue` : "Trending Products — Catalogue"}
        description="Browse LUNÉVIA's curated collection of natural agate slices, amethyst geodes, and rare gemstone products. Handpicked for collectors and luxury interiors."
        schema={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: selectedCategory ? `LUNÉVIA — ${selectedCategory}` : "LUNÉVIA Trending Products",
          description: "Curated collection of natural agate and gemstone products.",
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
            {selectedCategory ? "Collection" : "Most Popular"}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-light">
            {selectedCategory || TRENDING_TAB}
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
          <div className="text-center py-20 space-y-4">
            <p className="text-muted-foreground font-body">No products in this category yet.</p>
            {active !== TRENDING_TAB && (
              <Link
                to="/shop"
                className="inline-block px-5 py-2 border border-gold text-gold text-xs uppercase tracking-[0.15em] font-body hover:bg-gold/10 transition-colors"
              >
                View Trending Products
              </Link>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        )}
      </div>
    </div>
  );
}
