"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import {
  ShoppingCart,
  Search,
  Phone,
  ChevronDown,
  Menu,
  X,
  Shield,
  Package,
  Truck,
  Star,
} from "lucide-react";
import { useState } from "react";

const NAV_ITEMS = [
  {
    label: "Products",
    href: "/products",
    mega: true,
    columns: [
      {
        heading: "Personal Protective Equipment",
        links: [
          { label: "Hand Protection", href: "/products?category=Hand+Protection" },
          { label: "Eye & Face Protection", href: "/products?category=Eye+%26+Face+Protection" },
          { label: "Head Protection", href: "/products?category=Head+Protection" },
          { label: "Respiratory Protection", href: "/products?category=Respiratory+Protection" },
          { label: "Foot & Leg Protection", href: "/products?category=Foot+%26+Leg+Protection" },
          { label: "High Visibility", href: "/products?category=High+Visibility" },
        ],
      },
      {
        heading: "Facility & Safety",
        links: [
          { label: "Lockout / Tagout", href: "/products?category=Lockout+%2F+Tagout" },
          { label: "Fall Protection", href: "/products?category=Fall+Protection" },
          { label: "First Aid", href: "/products?category=First+Aid" },
          { label: "Janitorial & Sanitation", href: "/products?category=Janitorial+%26+Sanitation" },
          { label: "Spill Control", href: "/products" },
          { label: "Signage & Barriers", href: "/products" },
        ],
      },
      {
        heading: "Quick Access",
        links: [
          { label: "🔥 Top Sellers", href: "/products" },
          { label: "🆕 New Arrivals", href: "/products" },
          { label: "💰 Volume Deals", href: "/products" },
          { label: "CSA Certified", href: "/products" },
          { label: "Shop All Products", href: "/products" },
        ],
      },
    ],
  },
  { label: "Corporate Accounts", href: "#", mega: false },
  { label: "Volume Pricing", href: "#", mega: false },
  { label: "About", href: "#", mega: false },
];

export default function Header() {
  const { itemCount } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);

  return (
    <>
      {/* Top utility bar */}
      <div className="bg-shark-navy-800 text-white/70 text-xs py-2 hidden lg:block border-b border-white/10">
        <div className="max-w-screen-2xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <Truck size={12} className="text-shark-orange" />
              Free shipping on orders over $250
            </span>
            <span className="flex items-center gap-1.5">
              <Shield size={12} className="text-shark-orange" />
              CSA & ANSI certified products
            </span>
            <span className="flex items-center gap-1.5">
              <Package size={12} className="text-shark-orange" />
              Same-day dispatch on orders before 2PM EST
            </span>
          </div>
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer">
              <Phone size={12} />
              1-800-555-SHARK
            </span>
            <span className="text-white/30">|</span>
            <span className="hover:text-white transition-colors cursor-pointer">Sign In</span>
            <span className="hover:text-white transition-colors cursor-pointer">Register</span>
          </div>
        </div>
      </div>

      {/* Main header */}
      <header className="bg-shark-navy sticky top-0 z-50 shadow-nav">
        <div className="max-w-screen-2xl mx-auto px-6">
          <div className="flex items-center h-16 gap-6">
            {/* Logo */}
            <Link href="/" className="shrink-0 group">
              <Image
                src="/logo.png"
                alt="SupplyShark"
                width={148}
                height={48}
                className="h-10 w-auto object-contain group-hover:opacity-90 transition-opacity"
                priority
              />
            </Link>

            {/* DEMO badge */}
            <div className="shrink-0">
              <span className="bg-shark-orange text-white text-[10px] font-black px-2 py-0.5 rounded tracking-widest uppercase border border-orange-400/50 shadow-sm animate-pulse">
                DEMO
              </span>
            </div>

            {/* Search bar */}
            <div className="flex-1 max-w-2xl hidden lg:block">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search 14,000+ products: gloves, hard hats, respirators..."
                  className="w-full bg-white/10 text-white placeholder:text-white/40 border border-white/20 rounded-lg pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:bg-white/15 focus:border-white/40 transition-all"
                />
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-shark-orange hover:bg-shark-orange-600 text-white text-xs font-semibold px-3 py-1.5 rounded-md transition-colors">
                  Search
                </button>
              </div>
            </div>

            {/* Right actions */}
            <div className="flex items-center gap-1 ml-auto lg:ml-0">
              {/* Account */}
              <button className="hidden lg:flex items-center gap-2 text-white/70 hover:text-white px-3 py-2 rounded-lg hover:bg-white/10 transition-all text-sm font-medium">
                <div className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center">
                  <span className="text-xs font-bold">AC</span>
                </div>
                <span className="hidden xl:block">Account</span>
              </button>

              {/* Cart */}
              <Link
                href="/checkout"
                className="flex items-center gap-2 text-white/80 hover:text-white px-3 py-2 rounded-lg hover:bg-white/10 transition-all relative"
              >
                <div className="relative">
                  <ShoppingCart size={20} />
                  {itemCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-shark-orange text-white text-[10px] font-bold w-4.5 h-4.5 min-w-[18px] px-1 flex items-center justify-center rounded-full leading-none">
                      {itemCount > 99 ? "99+" : itemCount}
                    </span>
                  )}
                </div>
                <span className="hidden xl:block text-sm font-medium">Cart</span>
              </Link>

              {/* Mobile menu toggle */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden text-white/80 hover:text-white p-2 rounded-lg hover:bg-white/10 transition-all"
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>

          {/* Desktop nav row */}
          <nav className="hidden lg:flex items-center gap-1 pb-1 border-t border-white/10 pt-1">
            {NAV_ITEMS.map((item) =>
              item.mega ? (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setMegaOpen(true)}
                  onMouseLeave={() => setMegaOpen(false)}
                >
                  <button className="flex items-center gap-1 text-white/80 hover:text-white text-sm font-medium px-3 py-2 rounded-lg hover:bg-white/10 transition-all">
                    {item.label}
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-200 ${megaOpen ? "rotate-180" : ""}`}
                    />
                  </button>

                  {/* Mega menu */}
                  {megaOpen && (
                    <div className="absolute top-full left-0 mt-1 w-[700px] bg-white rounded-xl shadow-2xl border border-shark-steel-200 p-6 grid grid-cols-3 gap-6 animate-fade-in z-50">
                      {item.columns?.map((col) => (
                        <div key={col.heading}>
                          <p className="text-xs font-bold text-shark-steel tracking-widest uppercase mb-3">
                            {col.heading}
                          </p>
                          <ul className="space-y-1.5">
                            {col.links.map((link) => (
                              <li key={link.label}>
                                <Link
                                  href={link.href}
                                  className="text-sm text-shark-navy/80 hover:text-shark-orange transition-colors font-medium"
                                >
                                  {link.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-white/80 hover:text-white text-sm font-medium px-3 py-2 rounded-lg hover:bg-white/10 transition-all"
                >
                  {item.label}
                </Link>
              )
            )}

            <div className="ml-auto">
              <Link href="/checkout" className="btn-primary text-sm py-2 px-4">
                <Star size={14} />
                Corporate Account
              </Link>
            </div>
          </nav>
        </div>

        {/* Mobile nav */}
        {mobileOpen && (
          <div className="lg:hidden bg-shark-navy-800 border-t border-white/10 px-4 py-4 space-y-1 animate-fade-in">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="block text-white/80 hover:text-white font-medium py-2 px-3 rounded-lg hover:bg-white/10 transition-all"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </header>
    </>
  );
}
