"use client";

import { useState, useMemo } from "react";
import { SlidersHorizontal, X, ChevronDown, ChevronUp, Search } from "lucide-react";
import { PRODUCTS, CATEGORIES, BRANDS } from "@/lib/mockData";
import ProductCard from "@/components/ProductCard";

const PRICE_RANGES = [
  { label: "Under $10", min: 0, max: 10 },
  { label: "$10 – $25", min: 10, max: 25 },
  { label: "$25 – $50", min: 25, max: 50 },
  { label: "$50 – $150", min: 50, max: 150 },
  { label: "$150+", min: 150, max: Infinity },
];

const CERTIFICATIONS = ["ANSI/ISEA", "CSA", "NIOSH", "CE EN388", "ASTM"];

type Filters = {
  categories: string[];
  brands: string[];
  priceRange: { min: number; max: number } | null;
  certs: string[];
  inStockOnly: boolean;
  search: string;
};

function FilterSection({
  title,
  children,
  defaultOpen = true,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-shark-steel-200 pb-4 mb-4">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full mb-3"
      >
        <span className="text-sm font-bold text-shark-navy">{title}</span>
        {open ? (
          <ChevronUp size={15} className="text-shark-steel" />
        ) : (
          <ChevronDown size={15} className="text-shark-steel" />
        )}
      </button>
      {open && <div>{children}</div>}
    </div>
  );
}

export default function ProductsClient({ initialCategory }: { initialCategory?: string }) {
  const [filters, setFilters] = useState<Filters>({
    categories: initialCategory ? [initialCategory] : [],
    brands: [],
    priceRange: null,
    certs: [],
    inStockOnly: false,
    search: "",
  });
  const [sortBy, setSortBy] = useState("featured");
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const toggleCategory = (cat: string) =>
    setFilters((f) => ({
      ...f,
      categories: f.categories.includes(cat)
        ? f.categories.filter((c) => c !== cat)
        : [...f.categories, cat],
    }));

  const toggleBrand = (b: string) =>
    setFilters((f) => ({
      ...f,
      brands: f.brands.includes(b) ? f.brands.filter((x) => x !== b) : [...f.brands, b],
    }));

  const toggleCert = (cert: string) =>
    setFilters((f) => ({
      ...f,
      certs: f.certs.includes(cert) ? f.certs.filter((x) => x !== cert) : [...f.certs, cert],
    }));

  const clearFilters = () =>
    setFilters({ categories: [], brands: [], priceRange: null, certs: [], inStockOnly: false, search: "" });

  const activeFilterCount =
    filters.categories.length +
    filters.brands.length +
    (filters.priceRange ? 1 : 0) +
    filters.certs.length +
    (filters.inStockOnly ? 1 : 0);

  const filtered = useMemo(() => {
    let list = [...PRODUCTS];

    if (filters.search.trim()) {
      const q = filters.search.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.tags.some((t) => t.includes(q)) ||
          p.brand.toLowerCase().includes(q)
      );
    }
    if (filters.categories.length > 0) {
      list = list.filter((p) => filters.categories.includes(p.category));
    }
    if (filters.brands.length > 0) {
      list = list.filter((p) => filters.brands.includes(p.brand));
    }
    if (filters.priceRange) {
      list = list.filter(
        (p) =>
          p.tiers[0].price >= filters.priceRange!.min &&
          p.tiers[0].price <= filters.priceRange!.max
      );
    }
    if (filters.certs.length > 0) {
      list = list.filter((p) =>
        filters.certs.some((cert) =>
          p.certifications.some((c) => c.toLowerCase().includes(cert.toLowerCase()))
        )
      );
    }
    if (filters.inStockOnly) {
      list = list.filter((p) => p.inStock);
    }

    switch (sortBy) {
      case "price-asc":
        list.sort((a, b) => a.tiers[0].price - b.tiers[0].price);
        break;
      case "price-desc":
        list.sort((a, b) => b.tiers[0].price - a.tiers[0].price);
        break;
      case "rating":
        list.sort((a, b) => b.rating - a.rating);
        break;
      case "name":
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    return list;
  }, [filters, sortBy]);

  const Sidebar = () => (
    <aside className="w-64 shrink-0">
      <div className="bg-white border border-shark-steel-200 rounded-xl p-5 sticky top-20">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-bold text-shark-navy text-sm">Filters</h2>
          {activeFilterCount > 0 && (
            <button
              onClick={clearFilters}
              className="text-xs text-shark-orange hover:underline font-semibold flex items-center gap-1"
            >
              <X size={12} /> Clear all ({activeFilterCount})
            </button>
          )}
        </div>

        {/* Search */}
        <div className="relative mb-5">
          <input
            type="text"
            placeholder="Search products..."
            value={filters.search}
            onChange={(e) => setFilters((f) => ({ ...f, search: e.target.value }))}
            className="input pr-8 text-sm"
          />
          <Search size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-shark-steel/60" />
        </div>

        {/* In stock */}
        <div className="mb-5">
          <label className="flex items-center gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={filters.inStockOnly}
              onChange={(e) => setFilters((f) => ({ ...f, inStockOnly: e.target.checked }))}
              className="w-4 h-4 rounded accent-shark-orange"
            />
            <span className="text-sm font-semibold text-shark-navy">In Stock Only</span>
          </label>
        </div>

        <FilterSection title="Category">
          <div className="space-y-2">
            {CATEGORIES.map((cat) => (
              <label key={cat} className="flex items-center gap-2.5 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={filters.categories.includes(cat)}
                  onChange={() => toggleCategory(cat)}
                  className="w-4 h-4 rounded accent-shark-orange"
                />
                <span className="text-sm text-shark-navy/80 group-hover:text-shark-navy">{cat}</span>
              </label>
            ))}
          </div>
        </FilterSection>

        <FilterSection title="Brand">
          <div className="space-y-2">
            {BRANDS.map((b) => (
              <label key={b} className="flex items-center gap-2.5 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={filters.brands.includes(b)}
                  onChange={() => toggleBrand(b)}
                  className="w-4 h-4 rounded accent-shark-orange"
                />
                <span className="text-sm text-shark-navy/80 group-hover:text-shark-navy">{b}</span>
              </label>
            ))}
          </div>
        </FilterSection>

        <FilterSection title="Price Range">
          <div className="space-y-2">
            {PRICE_RANGES.map((range) => (
              <label key={range.label} className="flex items-center gap-2.5 cursor-pointer group">
                <input
                  type="radio"
                  name="priceRange"
                  checked={
                    filters.priceRange?.min === range.min && filters.priceRange?.max === range.max
                  }
                  onChange={() => setFilters((f) => ({ ...f, priceRange: range }))}
                  className="w-4 h-4 accent-shark-orange"
                />
                <span className="text-sm text-shark-navy/80 group-hover:text-shark-navy">{range.label}</span>
              </label>
            ))}
            {filters.priceRange && (
              <button
                onClick={() => setFilters((f) => ({ ...f, priceRange: null }))}
                className="text-xs text-shark-orange hover:underline mt-1"
              >
                Clear price filter
              </button>
            )}
          </div>
        </FilterSection>

        <FilterSection title="Certifications" defaultOpen={false}>
          <div className="space-y-2">
            {CERTIFICATIONS.map((cert) => (
              <label key={cert} className="flex items-center gap-2.5 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={filters.certs.includes(cert)}
                  onChange={() => toggleCert(cert)}
                  className="w-4 h-4 rounded accent-shark-orange"
                />
                <span className="text-sm text-shark-navy/80 group-hover:text-shark-navy">{cert}</span>
              </label>
            ))}
          </div>
        </FilterSection>
      </div>
    </aside>
  );

  return (
    <div className="max-w-screen-2xl mx-auto px-6 py-8">
      {/* Page header */}
      <div className="mb-7">
        <nav className="text-xs text-shark-steel mb-2 flex items-center gap-1.5">
          <span className="hover:text-shark-navy cursor-pointer">Home</span>
          <span>/</span>
          <span className="font-semibold text-shark-navy">Products</span>
        </nav>
        <h1 className="text-2xl font-extrabold text-shark-navy">All Products</h1>
        <p className="text-shark-steel text-sm mt-1">
          14,000+ industrial safety supplies with volume pricing for Canadian businesses
        </p>
      </div>

      <div className="flex gap-7">
        {/* Sidebar — desktop */}
        <div className="hidden lg:block">
          <Sidebar />
        </div>

        {/* Main content */}
        <div className="flex-1 min-w-0">
          {/* Toolbar */}
          <div className="flex items-center justify-between mb-5 pb-4 border-b border-shark-steel-200">
            <div className="flex items-center gap-3">
              {/* Mobile filter toggle */}
              <button
                onClick={() => setMobileSidebarOpen(true)}
                className="lg:hidden btn-secondary text-sm py-2"
              >
                <SlidersHorizontal size={15} />
                Filters
                {activeFilterCount > 0 && (
                  <span className="bg-shark-orange text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {activeFilterCount}
                  </span>
                )}
              </button>

              <span className="text-sm text-shark-steel">
                <span className="font-semibold text-shark-navy">{filtered.length}</span> products
                {activeFilterCount > 0 && " (filtered)"}
              </span>

              {/* Active filter chips */}
              <div className="hidden sm:flex flex-wrap gap-1.5">
                {filters.categories.map((c) => (
                  <button
                    key={c}
                    onClick={() => toggleCategory(c)}
                    className="flex items-center gap-1 bg-shark-orange/10 text-shark-orange text-xs font-semibold px-2 py-1 rounded-full hover:bg-shark-orange/20 transition-colors"
                  >
                    {c} <X size={10} />
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-sm text-shark-steel hidden sm:block">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="text-sm border border-shark-steel-200 rounded-lg px-3 py-2 bg-white text-shark-navy focus:outline-none focus:ring-2 focus:ring-shark-orange/40 font-medium"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
                <option value="name">Name A–Z</option>
              </select>
            </div>
          </div>

          {/* Product grid */}
          {filtered.length === 0 ? (
            <div className="text-center py-20 text-shark-steel">
              <div className="text-5xl mb-4">🔍</div>
              <p className="font-semibold text-lg text-shark-navy">No products match your filters</p>
              <p className="text-sm mt-2">Try adjusting or clearing your filters</p>
              <button onClick={clearFilters} className="btn-primary mt-5">
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-5">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile sidebar overlay */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-shark-navy/50"
            onClick={() => setMobileSidebarOpen(false)}
          />
          <div className="absolute right-0 top-0 bottom-0 w-80 bg-white overflow-auto p-5">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-bold text-shark-navy">Filters</h2>
              <button onClick={() => setMobileSidebarOpen(false)}>
                <X size={20} className="text-shark-steel" />
              </button>
            </div>
            <Sidebar />
          </div>
        </div>
      )}
    </div>
  );
}
