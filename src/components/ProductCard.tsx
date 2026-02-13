"use client";

import Link from "next/link";
import { Star, ShoppingCart, Package } from "lucide-react";
import { useCart } from "@/context/CartContext";
import ProductImage from "./ProductImage";
import type { Product } from "@/lib/mockData";

type Props = { product: Product };

export default function ProductCard({ product }: Props) {
  const { addItem } = useCart();
  const basePrice = product.tiers[0].price;
  const bestPrice = product.tiers[product.tiers.length - 1].price;

  return (
    <div className="card group flex flex-col overflow-hidden">
      {/* Image area */}
      <Link href={`/products/${product.slug}`} className="block relative">
        <div className="aspect-square bg-shark-steel-50 relative overflow-hidden">
          <ProductImage category={product.category} name={product.name} size="md" />
          {/* Hover overlay */}
          <div className="absolute inset-0 bg-shark-navy/0 group-hover:bg-shark-navy/5 transition-all duration-200" />
        </div>
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.badge && (
            <span className="bg-shark-orange text-white text-[10px] font-bold px-2 py-0.5 rounded-md shadow-sm uppercase tracking-wide">
              {product.badge}
            </span>
          )}
          {!product.inStock && (
            <span className="bg-shark-navy text-white text-[10px] font-semibold px-2 py-0.5 rounded-md">
              Out of Stock
            </span>
          )}
        </div>
      </Link>

      {/* Info */}
      <div className="flex flex-col flex-1 p-4">
        {/* Category */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-semibold text-shark-steel uppercase tracking-wider">
            {product.category}
          </span>
          <span className="text-[11px] font-mono text-shark-steel/70">{product.sku}</span>
        </div>

        {/* Name */}
        <Link href={`/products/${product.slug}`}>
          <h3 className="font-semibold text-shark-navy text-sm leading-snug group-hover:text-shark-orange transition-colors line-clamp-2 mb-2">
            {product.name}
          </h3>
        </Link>

        {/* Brand */}
        <p className="text-xs text-shark-steel mb-3">{product.brand}</p>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-3">
          <div className="flex">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star
                key={s}
                size={11}
                className={s <= Math.round(product.rating) ? "text-amber-400 fill-amber-400" : "text-shark-steel-200"}
              />
            ))}
          </div>
          <span className="text-xs text-shark-steel font-medium">
            {product.rating} ({product.reviewCount})
          </span>
        </div>

        {/* Pricing */}
        <div className="mt-auto">
          <div className="flex items-baseline gap-2 mb-1">
            <span className="text-lg font-bold text-shark-navy">
              ${basePrice.toFixed(2)}
            </span>
            <span className="text-xs text-shark-steel">/ unit</span>
          </div>
          <div className="flex items-center gap-1.5 mb-3">
            <Package size={11} className="text-shark-orange" />
            <span className="text-[11px] text-shark-orange font-semibold">
              As low as ${bestPrice.toFixed(2)} at 100+
            </span>
          </div>

          {/* Certifications */}
          <div className="flex flex-wrap gap-1 mb-3">
            {product.certifications.slice(0, 2).map((cert) => (
              <span
                key={cert}
                className="text-[10px] bg-blue-50 text-blue-700 border border-blue-200 px-1.5 py-0.5 rounded font-medium"
              >
                {cert}
              </span>
            ))}
          </div>

          {/* Add to cart */}
          <button
            onClick={() => addItem(product, 1)}
            disabled={!product.inStock}
            className="w-full flex items-center justify-center gap-2 bg-shark-navy hover:bg-shark-navy-700 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-semibold py-2.5 rounded-lg transition-all duration-150 hover:shadow-md active:scale-[0.98]"
          >
            <ShoppingCart size={15} />
            {product.inStock ? "Add to Cart" : "Out of Stock"}
          </button>
        </div>
      </div>
    </div>
  );
}
