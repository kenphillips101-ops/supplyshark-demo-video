"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ShoppingCart,
  Star,
  Shield,
  Truck,
  Package,
  ChevronRight,
  Plus,
  Minus,
  CheckCircle2,
  Info,
  Award,
  FileText,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import ProductImage from "@/components/ProductImage";
import type { Product } from "@/lib/mockData";

type Props = { product: Product };

export default function ProductDetailClient({ product }: Props) {
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState<"features" | "specs" | "certs">("features");
  const [addedFlash, setAddedFlash] = useState(false);

  const activeTier = [...product.tiers].reverse().find((t) => qty >= t.min) ?? product.tiers[0];
  const lineTotal = (qty * activeTier.price).toFixed(2);

  const handleQtyChange = (val: number) => {
    setQty(Math.max(1, Math.min(9999, val)));
  };

  const handleAddToCart = () => {
    addItem(product, qty);
    setAddedFlash(true);
    setTimeout(() => setAddedFlash(false), 2000);
  };

  return (
    <div className="max-w-screen-2xl mx-auto px-6 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-xs text-shark-steel mb-6">
        <Link href="/" className="hover:text-shark-navy">Home</Link>
        <ChevronRight size={12} />
        <Link href="/products" className="hover:text-shark-navy">Products</Link>
        <ChevronRight size={12} />
        <Link href={`/products?category=${encodeURIComponent(product.category)}`} className="hover:text-shark-navy">
          {product.category}
        </Link>
        <ChevronRight size={12} />
        <span className="font-semibold text-shark-navy truncate max-w-xs">{product.name}</span>
      </nav>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* ── Image panel ── */}
        <div className="lg:col-span-5">
          <div className="card overflow-hidden">
            <div className="aspect-square relative">
              <ProductImage
                category={product.category}
                name={product.name}
                size="lg"
                className="w-full h-full"
              />
              {product.badge && (
                <div className="absolute top-4 left-4">
                  <span className="bg-shark-orange text-white text-xs font-bold px-3 py-1 rounded-lg shadow uppercase tracking-wide">
                    {product.badge}
                  </span>
                </div>
              )}
            </div>
            {/* Thumbnail strip */}
            <div className="flex gap-2 p-4 border-t border-shark-steel-100">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className={`w-16 h-16 rounded-lg border-2 overflow-hidden cursor-pointer transition-colors ${
                    i === 0 ? "border-shark-orange" : "border-shark-steel-200 hover:border-shark-orange/50"
                  }`}
                >
                  <ProductImage category={product.category} name={product.name} size="sm" className="w-full h-full" />
                </div>
              ))}
            </div>
          </div>

          {/* Trust indicators */}
          <div className="grid grid-cols-3 gap-3 mt-4">
            {[
              { icon: Shield, label: "CSA Certified", sub: "Compliance docs included" },
              { icon: Truck, label: "Fast Shipping", sub: "2–3 day national" },
              { icon: Award, label: "Bulk Discount", sub: "Scales with volume" },
            ].map(({ icon: Icon, label, sub }) => (
              <div key={label} className="bg-shark-steel-50 border border-shark-steel-200 rounded-xl p-3 text-center">
                <Icon size={18} className="text-shark-orange mx-auto mb-1.5" />
                <div className="text-xs font-bold text-shark-navy">{label}</div>
                <div className="text-[10px] text-shark-steel mt-0.5">{sub}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Main info panel ── */}
        <div className="lg:col-span-4">
          {/* Header */}
          <div className="mb-5">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-semibold text-shark-steel uppercase tracking-wider">
                {product.category} · {product.subcategory}
              </span>
            </div>
            <h1 className="text-2xl font-extrabold text-shark-navy leading-tight mb-2">
              {product.name}
            </h1>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xs text-shark-steel font-mono bg-shark-steel-100 px-2 py-0.5 rounded">
                SKU: {product.sku}
              </span>
              <span className="text-xs text-shark-steel">by <span className="font-semibold text-shark-navy">{product.brand}</span></span>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    size={14}
                    className={
                      s <= Math.round(product.rating)
                        ? "text-amber-400 fill-amber-400"
                        : "text-shark-steel-200"
                    }
                  />
                ))}
              </div>
              <span className="text-sm font-semibold text-shark-navy">{product.rating}</span>
              <span className="text-sm text-shark-steel">({product.reviewCount} reviews)</span>
            </div>

            {/* Description */}
            <p className="text-shark-steel text-sm leading-relaxed">{product.description}</p>
          </div>

          {/* Certifications */}
          <div className="flex flex-wrap gap-2 mb-6">
            {product.certifications.map((cert) => (
              <span
                key={cert}
                className="flex items-center gap-1 text-xs bg-blue-50 text-blue-700 border border-blue-200 px-2.5 py-1 rounded-full font-semibold"
              >
                <CheckCircle2 size={11} />
                {cert}
              </span>
            ))}
          </div>

          {/* Tabs: features / specs / certs */}
          <div className="border-b border-shark-steel-200 mb-5">
            <div className="flex gap-1">
              {(["features", "specs", "certs"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`text-xs font-semibold px-4 py-2.5 border-b-2 transition-all capitalize ${
                    activeTab === tab
                      ? "border-shark-orange text-shark-orange"
                      : "border-transparent text-shark-steel hover:text-shark-navy"
                  }`}
                >
                  {tab === "certs" ? "Certifications" : tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {activeTab === "features" && (
            <ul className="space-y-2.5 animate-fade-in">
              {product.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-shark-navy/80">
                  <CheckCircle2 size={15} className="text-shark-orange shrink-0 mt-0.5" />
                  {f}
                </li>
              ))}
            </ul>
          )}

          {activeTab === "specs" && (
            <dl className="animate-fade-in">
              {Object.entries(product.specs).map(([k, v], i) => (
                <div
                  key={k}
                  className={`flex justify-between py-2.5 text-sm ${
                    i % 2 === 0 ? "bg-shark-steel-50" : "bg-white"
                  } px-3 rounded`}
                >
                  <dt className="font-semibold text-shark-navy">{k}</dt>
                  <dd className="text-shark-steel text-right">{v}</dd>
                </div>
              ))}
            </dl>
          )}

          {activeTab === "certs" && (
            <div className="space-y-3 animate-fade-in">
              {product.certifications.map((cert) => (
                <div key={cert} className="flex items-center gap-3 p-3 bg-blue-50 border border-blue-100 rounded-lg">
                  <FileText size={16} className="text-blue-600 shrink-0" />
                  <div>
                    <div className="text-sm font-semibold text-shark-navy">{cert}</div>
                    <div className="text-xs text-shark-steel mt-0.5">
                      Documentation available upon request
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ── Order panel ── */}
        <div className="lg:col-span-3">
          <div className="card p-5 sticky top-20">
            {/* Stock status */}
            <div className={`flex items-center gap-2 text-sm font-semibold mb-5 ${product.inStock ? "text-green-700" : "text-red-600"}`}>
              <div className={`w-2 h-2 rounded-full ${product.inStock ? "bg-green-500" : "bg-red-500"}`} />
              {product.inStock ? `In Stock (${product.stockCount.toLocaleString()} units)` : "Out of Stock"}
            </div>

            {/* Tiered pricing table */}
            <div className="mb-5">
              <p className="text-xs font-bold text-shark-navy mb-2.5 flex items-center gap-1.5">
                <Package size={13} className="text-shark-orange" />
                Volume Pricing
              </p>
              <div className="border border-shark-steel-200 rounded-lg overflow-hidden">
                {product.tiers.map((tier, i) => {
                  const isActive = activeTier === tier;
                  return (
                    <div
                      key={i}
                      className={`flex justify-between items-center px-3 py-2 text-sm transition-colors ${
                        isActive
                          ? "bg-shark-orange text-white font-bold"
                          : "border-b border-shark-steel-100 text-shark-navy"
                      }`}
                    >
                      <span className={isActive ? "text-white" : "text-shark-steel"}>{tier.label}</span>
                      <span className="font-bold">${tier.price.toFixed(2)}</span>
                    </div>
                  );
                })}
              </div>
              <p className="text-[11px] text-shark-steel mt-2 flex items-center gap-1">
                <Info size={11} />
                Prices in CAD, excl. taxes & shipping
              </p>
            </div>

            {/* Current price */}
            <div className="bg-shark-steel-50 border border-shark-steel-200 rounded-lg p-4 mb-5">
              <div className="flex items-baseline justify-between">
                <div>
                  <span className="text-2xl font-extrabold text-shark-navy">${activeTier.price.toFixed(2)}</span>
                  <span className="text-sm text-shark-steel ml-1">/ unit</span>
                </div>
                <div className="text-right">
                  <div className="text-xs text-shark-steel">Line total</div>
                  <div className="text-base font-bold text-shark-navy">${lineTotal}</div>
                </div>
              </div>
              {activeTier !== product.tiers[0] && (
                <div className="mt-2 text-xs text-green-700 font-semibold flex items-center gap-1">
                  <CheckCircle2 size={11} />
                  Saving ${((product.tiers[0].price - activeTier.price) * qty).toFixed(2)} vs. list price
                </div>
              )}
            </div>

            {/* Qty selector */}
            <div className="mb-4">
              <label className="text-xs font-bold text-shark-navy mb-2 block">Quantity</label>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleQtyChange(qty - 1)}
                  className="w-10 h-10 border border-shark-steel-200 rounded-lg flex items-center justify-center text-shark-navy hover:border-shark-orange hover:text-shark-orange transition-colors"
                >
                  <Minus size={16} />
                </button>
                <input
                  type="number"
                  min={1}
                  value={qty}
                  onChange={(e) => handleQtyChange(parseInt(e.target.value, 10) || 1)}
                  className="flex-1 text-center input font-bold text-base"
                />
                <button
                  onClick={() => handleQtyChange(qty + 1)}
                  className="w-10 h-10 border border-shark-steel-200 rounded-lg flex items-center justify-center text-shark-navy hover:border-shark-orange hover:text-shark-orange transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>
              {/* Quick qty buttons */}
              <div className="flex gap-2 mt-2">
                {[10, 50, 100].map((n) => (
                  <button
                    key={n}
                    onClick={() => handleQtyChange(n)}
                    className="flex-1 text-xs font-semibold border border-shark-steel-200 rounded-lg py-1.5 hover:border-shark-orange hover:text-shark-orange transition-colors"
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            {/* Add to cart */}
            <button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className={`w-full flex items-center justify-center gap-2 font-bold py-3.5 rounded-xl text-sm transition-all duration-200 mb-3 shadow-md ${
                addedFlash
                  ? "bg-green-600 text-white scale-[0.99]"
                  : "bg-shark-orange hover:bg-shark-orange-600 text-white hover:shadow-lg active:scale-[0.98]"
              } disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              <ShoppingCart size={16} />
              {addedFlash ? "✓ Added to Cart!" : "Add to Cart"}
            </button>

            <button className="w-full btn-secondary text-sm py-3 justify-center">
              Request Quote
            </button>

            {/* Shipping note */}
            <div className="mt-4 pt-4 border-t border-shark-steel-100 space-y-2">
              <div className="flex items-center gap-2 text-xs text-shark-steel">
                <Truck size={13} className="text-shark-orange shrink-0" />
                <span>Free shipping on this order over $250</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-shark-steel">
                <Package size={13} className="text-shark-orange shrink-0" />
                <span>Usually ships within 1 business day</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
