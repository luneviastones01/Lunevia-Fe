import { Link, useLocation } from "react-router-dom";
import { Menu, X, ShoppingBag, Sun, Moon, ChevronDown } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useCart } from "@/contexts/CartContext";
import { useTheme } from "@/contexts/ThemeContext";
import { useProducts } from "@/contexts/ProductsContext";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<"catalog" | "stone" | null>(null);
  const [mobileDropdown, setMobileDropdown] = useState<"catalog" | "stone" | null>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const { totalItems, toggleCart } = useCart();
  const { theme, toggleTheme } = useTheme();
  const { categories, stones, products } = useProducts();

  const activeCategories = categories.filter(
    (cat) => cat !== "All" && products.some((p) => p.category === cat)
  );
  const activeStones = Array.from(
    new Set([
      ...stones.filter((s) => products.some((p) => p.stone?.toLowerCase() === s.toLowerCase())),
      ...products.map((p) => p.stone?.trim() || "").filter(Boolean),
    ])
  );

  const dropdownMenus: Record<string, { key: "catalog" | "stone"; items: { label: string; to: string; featured?: boolean }[] }> = {
    "/shop": {
      key: "catalog",
      items: [
        { label: "Trending Products", to: "/shop", featured: true },
        ...activeCategories.map((cat) => ({ label: cat, to: `/shop?category=${encodeURIComponent(cat)}` })),
      ],
    },
    "/shop-by-stone": {
      key: "stone",
      items: activeStones.map((s) => ({ label: s, to: `/shop-by-stone?stone=${encodeURIComponent(s)}` })),
    },
  };

  useEffect(() => {
    setOpenDropdown(null);
    setMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Catalogue", path: "/shop" },
    { name: "Shop by Stone", path: "/shop-by-stone" },
    { name: "WholeSale & BulkOrders", path: "/wholesale" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const handleBrandClick = (e: React.MouseEvent) => {
    if (typeof window !== "undefined") {
      if (location.pathname === "/") {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-[12px] border-b border-border/60 transition-colors duration-300 pt-[env(safe-area-inset-top)]">
      <div className="container mx-auto px-5 md:px-6 h-16 flex items-center justify-between relative">
        <Link
          to="/"
          onClick={handleBrandClick}
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <img
            src="/logo.png"
            alt="LUNÉVIA"
            className="w-8 h-8 sm:w-9 sm:h-9 object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <span className="font-display text-2xl font-semibold tracking-wider gold-text-gradient">
            LUNÉVIA
          </span>
        </Link>

        {/* Desktop Nav - Centered */}
        <div ref={navRef} className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            const menu = dropdownMenus[link.path];
            if (menu) {
              const isOpen = openDropdown === menu.key;
              return (
                <div
                  key={link.path}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(menu.key)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    onClick={() => setOpenDropdown((prev) => (prev === menu.key ? null : menu.key))}
                    aria-label={`Toggle ${link.name} menu`}
                    aria-expanded={isOpen}
                    className={`flex items-center gap-1 text-sm font-body tracking-wide transition-colors duration-300 whitespace-nowrap cursor-pointer ${
                      isActive ? "text-gold font-medium" : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <span>{link.name}</span>
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>

                  {isOpen && (
                    <div className="absolute top-full left-0 pt-2 w-56 z-50">
                      <div className="bg-background border border-border rounded-md shadow-xl py-1.5 max-h-80 overflow-y-auto">
                        {menu.items.length === 0 ? (
                          <span className="block px-4 py-2 text-xs text-muted-foreground font-body">
                            No items available yet
                          </span>
                        ) : (
                          menu.items.map((item, idx) => {
                            const currentFull = `${location.pathname}${location.search}`;
                            const isItemActive = currentFull === item.to;
                            const showDivider = idx === 1 && menu.items[0]?.featured;
                            return (
                              <div key={item.to}>
                                {showDivider && <div className="my-1 border-t border-border/50" />}
                                <Link
                                  to={item.to}
                                  onClick={() => setOpenDropdown(null)}
                                  className={`block px-4 py-2 text-xs font-body transition-colors ${
                                    item.featured ? "uppercase tracking-[0.12em]" : "tracking-wide"
                                  } ${
                                    isItemActive
                                      ? "text-gold bg-gold/10 font-medium"
                                      : item.featured
                                        ? "text-foreground/85 hover:text-gold hover:bg-secondary/50"
                                        : "text-muted-foreground hover:text-gold hover:bg-secondary/50"
                                  }`}
                                >
                                  {item.label}
                                </Link>
                              </div>
                            );
                          })
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-body tracking-wide transition-colors duration-300 whitespace-nowrap ${
                  isActive ? "text-gold font-medium" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* Right Actions: Theme Toggle, Cart & Mobile Menu */}
        <div className="flex items-center gap-1">
          {/* Theme Toggle Button */}
          <button
            type="button"
            onClick={toggleTheme}
            className="w-11 h-11 flex items-center justify-center text-foreground hover:text-gold transition-colors rounded-full hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer"
            aria-label={theme === "dark" ? "Switch to Luxury Warm-Ivory theme" : "Switch to Midnight Obsidian theme"}
            title={theme === "dark" ? "Switch to Luxury Warm-Ivory theme" : "Switch to Midnight Obsidian theme"}
          >
            {theme === "dark" ? <Sun size={19} className="text-gold" /> : <Moon size={19} className="text-foreground" />}
          </button>

          {/* Cart Trigger Button */}
          <button
            type="button"
            onClick={toggleCart}
            className="relative w-11 h-11 flex items-center justify-center text-foreground hover:text-gold transition-colors rounded-full hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer"
            aria-label={`View selection (${totalItems} items)`}
            title="View selection"
          >
            <ShoppingBag size={20} />
            {totalItems > 0 && (
              <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-gold text-black font-mono text-[10px] font-bold flex items-center justify-center shadow-xs">
                {totalItems > 99 ? "99+" : totalItems}
              </span>
            )}
          </button>

          {/* Mobile Hamburger (44x44px minimum tap target) */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="w-11 h-11 flex items-center justify-center text-foreground hover:text-gold transition-colors"
              aria-label="Toggle Menu"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="md:hidden bg-background border-b border-border animate-fade-in">
          <div className="container mx-auto px-5 py-4 flex flex-col gap-2">
            {navLinks.map((link) => {
              const menu = dropdownMenus[link.path];
              if (menu) {
                const isMobileOpen = mobileDropdown === menu.key;
                return (
                  <div key={link.path} className="flex flex-col">
                    <button
                      type="button"
                      onClick={() => setMobileDropdown((prev) => (prev === menu.key ? null : menu.key))}
                      aria-expanded={isMobileOpen}
                      className={`text-sm tracking-wide flex items-center justify-between min-h-[44px] w-full text-left cursor-pointer ${
                        location.pathname === link.path ? "text-gold font-medium" : "text-muted-foreground"
                      }`}
                    >
                      <span>{link.name}</span>
                      <ChevronDown
                        size={16}
                        className={`transition-transform duration-200 ${isMobileOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                    {isMobileOpen && (
                      <div className="pl-4 pb-2 flex flex-col gap-1 border-l border-border/60 ml-2">
                        {menu.items.map((item) => (
                          <Link
                            key={item.to}
                            to={item.to}
                            onClick={() => setMenuOpen(false)}
                            className={`text-xs tracking-wide min-h-[38px] flex items-center ${
                              `${location.pathname}${location.search}` === item.to
                                ? "text-gold font-medium"
                                : "text-muted-foreground"
                            }`}
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMenuOpen(false)}
                  className={`text-sm tracking-wide min-h-[44px] flex items-center ${
                    location.pathname === link.path ? "text-gold font-medium" : "text-muted-foreground"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
}
