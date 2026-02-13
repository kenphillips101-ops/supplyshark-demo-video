import Link from "next/link";
import {
  ArrowRight,
  Shield,
  Truck,
  CreditCard,
  Users,
  ChevronRight,
  CheckCircle2,
  Star,
  Package,
  BarChart3,
  Headphones,
  Award,
} from "lucide-react";
import { PRODUCTS, TESTIMONIALS, STATS, CATEGORIES, HERO_FEATURES } from "@/lib/mockData";
import ProductCard from "@/components/ProductCard";

const CATEGORY_ICONS: Record<string, string> = {
  "Hand Protection": "🧤",
  "Eye & Face Protection": "🥽",
  "Head Protection": "⛑️",
  "Respiratory Protection": "😷",
  "Foot & Leg Protection": "👢",
  "High Visibility": "🦺",
  "Janitorial & Sanitation": "🧹",
  "First Aid": "🩺",
  "Lockout / Tagout": "🔒",
  "Fall Protection": "🪝",
};

export default function HomePage() {
  const featuredProducts = PRODUCTS.slice(0, 4);

  return (
    <div>
      {/* ─── HERO ─────────────────────────────────────────── */}
      <section className="bg-shark-navy relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
            backgroundSize: "32px 32px",
          }}
        />
        {/* Gradient accent */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-shark-orange/10 to-transparent pointer-events-none" />

        <div className="max-w-screen-2xl mx-auto px-6 py-20 lg:py-28 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: copy */}
            <div>
              <div className="inline-flex items-center gap-2 bg-shark-orange/15 border border-shark-orange/30 text-shark-orange-400 text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
                <Star size={12} className="fill-shark-orange text-shark-orange" />
                Canada's B2B Industrial Safety Supplier
              </div>
              <h1 className="text-white font-extrabold text-4xl lg:text-5xl xl:text-6xl leading-[1.05] mb-5">
                Quality Supplies for{" "}
                <span className="text-shark-orange">Every Business</span>{" "}
                in Canada
              </h1>
              <p className="text-white/60 text-lg leading-relaxed mb-8 max-w-xl">
                Trusted by 3,000+ Canadian businesses. Volume pricing on 14,000+ CSA & ANSI certified safety products.
                Dedicated account management, Net 30 terms, and 2–3 day national shipping.
              </p>

              {/* Feature bullets */}
              <ul className="space-y-2.5 mb-10">
                {HERO_FEATURES.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-white/80 text-sm">
                    <CheckCircle2 size={16} className="text-shark-orange shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3">
                <Link href="/products" className="btn-primary-lg text-base">
                  Shop All Products
                  <ArrowRight size={18} />
                </Link>
                <Link
                  href="#"
                  className="inline-flex items-center gap-2 border-2 border-white/20 text-white font-semibold px-7 py-3.5 rounded-lg hover:bg-white/10 transition-all text-base"
                >
                  Open Corporate Account
                </Link>
              </div>
            </div>

            {/* Right: stat cards */}
            <div className="grid grid-cols-2 gap-4">
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/8 transition-colors"
                >
                  <div className="text-shark-orange font-extrabold text-3xl mb-1">{stat.value}</div>
                  <div className="text-white/60 text-sm font-medium">{stat.label}</div>
                </div>
              ))}
              {/* Trust badge */}
              <div className="col-span-2 bg-shark-orange/10 border border-shark-orange/20 rounded-xl p-5 flex items-center gap-4">
                <div className="w-12 h-12 bg-shark-orange/20 rounded-full flex items-center justify-center shrink-0">
                  <Shield size={22} className="text-shark-orange" />
                </div>
                <div>
                  <div className="text-white font-bold text-sm">CSA & ANSI Certified</div>
                  <div className="text-white/60 text-xs mt-0.5">
                    All safety products carry valid Canadian & US compliance documentation
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── TRUST STRIP ──────────────────────────────────── */}
      <section className="bg-shark-steel-100 border-b border-shark-steel-200">
        <div className="max-w-screen-2xl mx-auto px-6 py-5">
          <div className="flex flex-wrap items-center justify-center lg:justify-between gap-6 text-sm text-shark-steel">
            {[
              { icon: Truck, text: "Free shipping over $250 · National coverage" },
              { icon: Shield, text: "CSA · ANSI · NIOSH certified products" },
              { icon: CreditCard, text: "Net 30 terms for qualifying accounts" },
              { icon: Users, text: "Dedicated B2B account management" },
              { icon: Package, text: "Same-day dispatch before 2PM EST" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 font-medium text-shark-navy/70">
                <Icon size={16} className="text-shark-orange shrink-0" />
                {text}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CATEGORY GRID ────────────────────────────────── */}
      <section className="py-16 bg-white">
        <div className="max-w-screen-2xl mx-auto px-6">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="section-label mb-2">Browse by Category</p>
              <h2 className="text-3xl font-extrabold text-shark-navy">Find What You Need</h2>
            </div>
            <Link href="/products" className="btn-ghost text-sm hidden sm:flex">
              All Categories <ChevronRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat}
                href={`/products?category=${encodeURIComponent(cat)}`}
                className="group flex flex-col items-center gap-3 bg-white border border-shark-steel-200 rounded-xl p-5 text-center hover:border-shark-orange hover:shadow-card-hover transition-all duration-200"
              >
                <span className="text-3xl">{CATEGORY_ICONS[cat] ?? "📦"}</span>
                <span className="text-xs font-semibold text-shark-navy group-hover:text-shark-orange transition-colors leading-snug">
                  {cat}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FEATURED PRODUCTS ────────────────────────────── */}
      <section className="py-16 bg-shark-steel-50">
        <div className="max-w-screen-2xl mx-auto px-6">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="section-label mb-2">Top Performers</p>
              <h2 className="text-3xl font-extrabold text-shark-navy">Best-Selling Products</h2>
              <p className="text-shark-steel mt-2 text-sm">
                High-volume picks trusted by Canadian safety managers
              </p>
            </div>
            <Link href="/products" className="btn-secondary text-sm hidden sm:flex">
              View All Products <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-8">
            <Link href="/products" className="btn-primary">
              Explore Full Catalogue <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── VALUE PROPS ──────────────────────────────────── */}
      <section className="py-16 bg-white">
        <div className="max-w-screen-2xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="section-label mb-2">Why SupplyShark</p>
            <h2 className="text-3xl font-extrabold text-shark-navy">Built for Canadian B2B Buyers</h2>
            <p className="text-shark-steel mt-3 max-w-2xl mx-auto text-sm">
              We've eliminated the friction from industrial procurement. One account, one invoice, no hassle.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: BarChart3,
                title: "Tiered Volume Pricing",
                desc: "Pricing that automatically scales with your order size. The more you buy, the more you save — no negotiation required.",
                color: "bg-blue-50 text-blue-600",
              },
              {
                icon: Award,
                title: "Compliance Documentation",
                desc: "Every product ships with up-to-date SDS sheets, CSA/ANSI certifications, and audit-ready compliance docs.",
                color: "bg-orange-50 text-shark-orange",
              },
              {
                icon: Headphones,
                title: "Dedicated Account Rep",
                desc: "Corporate accounts get a named account manager for quotes, custom kitting, and procurement program support.",
                color: "bg-purple-50 text-purple-600",
              },
              {
                icon: CreditCard,
                title: "Flexible Payment Terms",
                desc: "Pay by credit card, corporate account, or Net 30 terms (upon approval). Consolidated monthly invoicing available.",
                color: "bg-green-50 text-green-600",
              },
            ].map(({ icon: Icon, title, desc, color }) => (
              <div key={title} className="card p-6">
                <div className={`w-11 h-11 rounded-xl ${color} flex items-center justify-center mb-4`}>
                  <Icon size={22} />
                </div>
                <h3 className="font-bold text-shark-navy mb-2 text-base">{title}</h3>
                <p className="text-shark-steel text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─────────────────────────────────── */}
      <section className="py-16 bg-shark-navy">
        <div className="max-w-screen-2xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-shark-orange font-semibold text-sm tracking-widest uppercase mb-2">
              Customer Stories
            </p>
            <h2 className="text-3xl font-extrabold text-white">Trusted Across Canada</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.id}
                className="bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/8 transition-colors"
              >
                <div className="flex mb-4">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} size={14} className="text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-white/80 text-sm leading-relaxed mb-5 italic">"{t.text}"</p>
                <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                  <div className="w-9 h-9 rounded-full bg-shark-orange/20 flex items-center justify-center text-shark-orange font-bold text-sm">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">{t.name}</div>
                    <div className="text-white/50 text-xs">{t.title} · {t.company}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── BOTTOM CTA ───────────────────────────────────── */}
      <section className="py-16 bg-shark-steel-50">
        <div className="max-w-screen-2xl mx-auto px-6">
          <div className="bg-shark-orange rounded-2xl p-10 lg:p-14 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div>
              <h2 className="text-white font-extrabold text-3xl lg:text-4xl mb-3">
                Ready to simplify procurement?
              </h2>
              <p className="text-white/80 text-base max-w-xl">
                Open a corporate account today. Volume pricing, dedicated support, and consolidated billing —
                built for serious Canadian operations.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Link
                href="/products"
                className="bg-white text-shark-orange font-bold px-7 py-3.5 rounded-xl hover:bg-shark-steel-100 transition-colors text-sm shadow-md whitespace-nowrap"
              >
                Browse Products
              </Link>
              <Link
                href="/checkout"
                className="border-2 border-white/60 text-white font-semibold px-7 py-3.5 rounded-xl hover:bg-white/10 transition-colors text-sm whitespace-nowrap"
              >
                View Checkout Demo
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
