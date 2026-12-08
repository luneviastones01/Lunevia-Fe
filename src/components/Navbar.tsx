import { Link, useLocation } from "react-router-dom";
import { Menu, X, ShoppingBag, Sun, Moon, ChevronDown, Home, LayoutGrid, Gem, Package, Info, Mail } from "lucide-react";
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

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const navLinks = [
    { name: "Home", path: "/", icon: Home },
    { name: "Catalogue", path: "/shop", icon: LayoutGrid },
    { name: "Shop by Stone", path: "/shop-by-stone", icon: Gem },
    { name: "WholeSale & BulkOrders", path: "/wholesale", icon: Package },
    { name: "About", path: "/about", icon: Info },
    { name: "Contact", path: "/contact", icon: Mail },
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
    <>
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-[12px] border-b border-border/60 transition-colors duration-300 pt-[env(safe-area-inset-top)]">
      <div className="container mx-auto px-5 md:px-6 h-16 flex items-center justify-between relative">
        <div className="flex items-center gap-1.5">
          {/* Mobile Hamburger on Left (matches left-side sidebar) */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex md:hidden w-11 h-11 -ml-2 items-center justify-center text-foreground hover:text-gold transition-colors cursor-pointer"
            aria-label="Toggle Menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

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
        </div>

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
        </div>
      </div>
    </nav>

      {/* Mobile Left-Side Slide-Out Sidebar */}
      <div
        className={`fixed inset-0 z-50 md:hidden transition-opacity duration-300 ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        aria-hidden={!menuOpen}
      >
        {/* Backdrop */}
        <div
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 bg-black/60"
          aria-hidden="true"
        />

        {/* Left Sidebar Panel */}
        <aside
          className={`fixed inset-y-0 left-0 w-72 max-w-[85vw] bg-background border-r border-border shadow-2xl flex flex-col pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] transition-transform duration-300 ease-out ${
            menuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
            {/* Sidebar Header with Logo */}
            <div className="h-16 px-5 flex items-center border-b border-border/60 shrink-0">
              <Link
                to="/"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2.5"
              >
                <img src="/logo.png" alt="LUNÉVIA" className="w-8 h-8 sm:w-9 sm:h-9 object-contain" />
                <span className="font-display text-2xl font-semibold tracking-wider gold-text-gradient">
                  LUNÉVIA
                </span>
              </Link>
            </div>

            {/* Scrollable Nav Items */}
            <div className="flex-1 overflow-y-auto px-3 py-4 flex flex-col gap-1">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const menu = dropdownMenus[link.path];
                const isActive = location.pathname === link.path;

                if (menu) {
                  const isMobileOpen = mobileDropdown === menu.key;
                  return (
                    <div key={link.path} className="flex flex-col">
                      <button
                        type="button"
                        onClick={() => setMobileDropdown((prev) => (prev === menu.key ? null : menu.key))}
                        aria-expanded={isMobileOpen}
                        className={`px-3 min-h-[44px] rounded-md text-sm font-body tracking-wide flex items-center justify-between w-full text-left transition-colors cursor-pointer ${
                          isActive
                            ? "text-gold bg-gold/10 font-medium"
                            : "text-foreground/85 hover:bg-secondary/60 hover:text-foreground"
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <Icon size={18} className={isActive ? "text-gold" : "text-muted-foreground"} />
                          <span>{link.name}</span>
                        </span>
                        <ChevronDown
                          size={16}
                          className={`transition-transform duration-200 ${isMobileOpen ? "rotate-180" : ""}`}
                        />
                      </button>
                      {isMobileOpen && (
                        <div className="pl-10 pr-2 py-1 flex flex-col gap-0.5">
                          {menu.items.map((item) => (
                            <Link
                              key={item.to}
                              to={item.to}
                              onClick={() => setMenuOpen(false)}
                              className={`text-xs font-body tracking-wide min-h-[38px] px-2 rounded flex items-center transition-colors ${
                                `${location.pathname}${location.search}` === item.to
                                  ? "text-gold font-medium bg-gold/5"
                                  : "text-muted-foreground hover:text-gold"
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
                    className={`px-3 min-h-[44px] rounded-md text-sm font-body tracking-wide flex items-center gap-3 transition-colors ${
                      isActive
                        ? "text-gold bg-gold/10 font-medium"
                        : "text-foreground/85 hover:bg-secondary/60 hover:text-foreground"
                    }`}
                  >
                    <Icon size={18} className={isActive ? "text-gold" : "text-muted-foreground"} />
                    <span>{link.name}</span>
                  </Link>
                );
              })}
            </div>

            {/* Sidebar Footer */}
            <div className="px-5 py-3.5 border-t border-border/60 text-[11px] font-body text-muted-foreground flex items-center justify-center gap-2 shrink-0">
              <Link to="/privacy-policy" onClick={() => setMenuOpen(false)} className="hover:text-gold transition-colors">
                Privacy Policy
              </Link>
              <span>•</span>
              <Link to="/terms-and-conditions" onClick={() => setMenuOpen(false)} className="hover:text-gold transition-colors">
                Terms &amp; Conditions
              </Link>
            </div>
          </aside>
      </div>
    </>
  );
}
