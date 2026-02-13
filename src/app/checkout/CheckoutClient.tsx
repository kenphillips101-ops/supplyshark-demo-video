"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ShoppingCart,
  CreditCard,
  Building2,
  FileText,
  Trash2,
  Plus,
  Minus,
  Shield,
  Truck,
  CheckCircle2,
  ArrowLeft,
  Lock,
  ChevronRight,
  Package,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import ProductImage from "@/components/ProductImage";

type PaymentMethod = "credit_card" | "corporate" | "net30";
type CheckoutStep = "cart" | "shipping" | "payment" | "review" | "confirmed";

const PAYMENT_METHODS: { id: PaymentMethod; label: string; desc: string; icon: React.ReactNode }[] = [
  {
    id: "credit_card",
    label: "Credit Card",
    desc: "Visa, Mastercard, Amex accepted. Instant approval.",
    icon: <CreditCard size={20} />,
  },
  {
    id: "corporate",
    label: "Corporate Account",
    desc: "Bill to your existing SupplyShark corporate account.",
    icon: <Building2 size={20} />,
  },
  {
    id: "net30",
    label: "Net 30 — Upon Approval",
    desc: "Apply for terms. Typical approval 1–2 business days.",
    icon: <FileText size={20} />,
  },
];

const CANADIAN_PROVINCES = [
  "AB", "BC", "MB", "NB", "NL", "NS", "NT", "NU", "ON", "PE", "QC", "SK", "YT",
];

function StepIndicator({ step }: { step: CheckoutStep }) {
  const steps: { key: CheckoutStep; label: string }[] = [
    { key: "cart", label: "Cart" },
    { key: "shipping", label: "Shipping" },
    { key: "payment", label: "Payment" },
    { key: "review", label: "Review" },
  ];
  const currentIdx = steps.findIndex((s) => s.key === step);

  return (
    <div className="flex items-center gap-2">
      {steps.map((s, i) => (
        <div key={s.key} className="flex items-center gap-2">
          <div
            className={`flex items-center gap-1.5 text-xs font-semibold ${
              i <= currentIdx ? "text-shark-orange" : "text-shark-steel"
            }`}
          >
            <div
              className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                i < currentIdx
                  ? "bg-shark-orange text-white"
                  : i === currentIdx
                  ? "bg-shark-orange text-white ring-2 ring-shark-orange/30"
                  : "bg-shark-steel-200 text-shark-steel"
              }`}
            >
              {i < currentIdx ? <CheckCircle2 size={14} /> : i + 1}
            </div>
            <span className="hidden sm:block">{s.label}</span>
          </div>
          {i < steps.length - 1 && (
            <ChevronRight size={14} className={i < currentIdx ? "text-shark-orange" : "text-shark-steel-200"} />
          )}
        </div>
      ))}
    </div>
  );
}

export default function CheckoutClient() {
  const { items, subtotal, updateQty, removeItem, clearCart } = useCart();
  const [step, setStep] = useState<CheckoutStep>("cart");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("credit_card");

  const [shipping] = useState({
    companyName: "Titan Manufacturing Inc.",
    contactName: "Marcus Thompson",
    email: "marcus@titanmfg.ca",
    phone: "416-555-0182",
    address: "1200 Industrial Pkwy",
    city: "Mississauga",
    province: "ON",
    postalCode: "L5N 2W6",
    country: "Canada",
  });

  const [cardInfo] = useState({
    number: "•••• •••• •••• 4892",
    name: "Marcus Thompson",
    expiry: "09/27",
    cvv: "•••",
  });

  const hst = subtotal * 0.13;
  const shippingCost = subtotal >= 250 ? 0 : 24.95;
  const total = subtotal + hst + shippingCost;

  const OrderSummary = ({ compact = false }: { compact?: boolean }) => (
    <div className={`bg-white ${compact ? "" : "card"} ${compact ? "" : "p-5"}`}>
      {!compact && (
        <h3 className="font-bold text-shark-navy mb-4 flex items-center gap-2">
          <Package size={16} className="text-shark-orange" />
          Order Summary
        </h3>
      )}

      {/* Items */}
      {items.length > 0 ? (
        <div className={`space-y-3 ${compact ? "mb-4" : "mb-5"}`}>
          {items.map((item) => (
            <div key={item.product.id} className="flex gap-3">
              <div className="w-14 h-14 rounded-lg overflow-hidden shrink-0 border border-shark-steel-200">
                <ProductImage category={item.product.category} name={item.product.name} size="sm" className="w-full h-full" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-shark-navy line-clamp-2 leading-snug">
                  {item.product.name}
                </p>
                <p className="text-[11px] text-shark-steel mt-0.5">
                  Qty: {item.quantity} × ${item.unitPrice.toFixed(2)}
                </p>
              </div>
              <div className="text-sm font-bold text-shark-navy shrink-0">
                ${(item.quantity * item.unitPrice).toFixed(2)}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-sm text-shark-steel italic mb-4">No items in cart</p>
      )}

      {/* Totals */}
      <div className={`border-t border-shark-steel-100 pt-4 space-y-2 text-sm`}>
        <div className="flex justify-between text-shark-steel">
          <span>Subtotal</span>
          <span className="font-medium text-shark-navy">${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-shark-steel">
          <span>HST (13%)</span>
          <span className="font-medium text-shark-navy">${hst.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-shark-steel">
          <span>Shipping</span>
          <span className={`font-medium ${shippingCost === 0 ? "text-green-600" : "text-shark-navy"}`}>
            {shippingCost === 0 ? "FREE" : `$${shippingCost.toFixed(2)}`}
          </span>
        </div>
        {shippingCost > 0 && (
          <p className="text-[11px] text-shark-steel italic">
            Add ${(250 - subtotal).toFixed(2)} more for free shipping
          </p>
        )}
        <div className="flex justify-between font-extrabold text-shark-navy text-base pt-2 border-t border-shark-steel-100">
          <span>Total (CAD)</span>
          <span>${total.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );

  /* ── STEP: CART ── */
  if (step === "cart") {
    return (
      <div className="max-w-screen-xl mx-auto px-6 py-8">
        <div className="mb-6">
          <StepIndicator step="cart" />
          <h1 className="text-2xl font-extrabold text-shark-navy mt-4 flex items-center gap-2">
            <ShoppingCart size={24} className="text-shark-orange" />
            Your Cart
            {items.length > 0 && (
              <span className="text-sm font-normal text-shark-steel ml-1">
                ({items.reduce((a, i) => a + i.quantity, 0)} items)
              </span>
            )}
          </h1>
        </div>

        {items.length === 0 ? (
          <div className="card p-16 text-center">
            <ShoppingCart size={48} className="text-shark-steel-200 mx-auto mb-4" />
            <h2 className="text-lg font-bold text-shark-navy mb-2">Your cart is empty</h2>
            <p className="text-shark-steel text-sm mb-6">
              Browse our catalogue and add products to get started.
            </p>
            <Link href="/products" className="btn-primary">
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-7">
            {/* Cart items */}
            <div className="lg:col-span-2 space-y-3">
              {items.map((item) => (
                <div key={item.product.id} className="card p-4 flex gap-4">
                  <Link href={`/products/${item.product.slug}`} className="shrink-0">
                    <div className="w-20 h-20 rounded-xl overflow-hidden border border-shark-steel-200">
                      <ProductImage
                        category={item.product.category}
                        name={item.product.name}
                        size="sm"
                        className="w-full h-full"
                      />
                    </div>
                  </Link>

                  <div className="flex-1 min-w-0">
                    <Link href={`/products/${item.product.slug}`}>
                      <h3 className="font-semibold text-shark-navy text-sm hover:text-shark-orange transition-colors line-clamp-2 mb-1">
                        {item.product.name}
                      </h3>
                    </Link>
                    <p className="text-xs text-shark-steel mb-1">
                      {item.product.brand} · SKU: {item.product.sku}
                    </p>
                    <div className="flex flex-wrap gap-1 mb-2">
                      {item.product.certifications.slice(0, 2).map((c) => (
                        <span key={c} className="text-[10px] bg-blue-50 text-blue-700 border border-blue-200 px-1.5 py-0.5 rounded font-medium">
                          {c}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between flex-wrap gap-3">
                      {/* Qty */}
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQty(item.product.id, item.quantity - 1)}
                          className="w-7 h-7 rounded-lg border border-shark-steel-200 flex items-center justify-center hover:border-shark-orange hover:text-shark-orange transition-colors"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="w-10 text-center text-sm font-bold text-shark-navy">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQty(item.product.id, item.quantity + 1)}
                          className="w-7 h-7 rounded-lg border border-shark-steel-200 flex items-center justify-center hover:border-shark-orange hover:text-shark-orange transition-colors"
                        >
                          <Plus size={12} />
                        </button>
                      </div>

                      {/* Price */}
                      <div className="text-right">
                        <div className="text-base font-extrabold text-shark-navy">
                          ${(item.quantity * item.unitPrice).toFixed(2)}
                        </div>
                        <div className="text-[11px] text-shark-steel">
                          ${item.unitPrice.toFixed(2)} / unit
                        </div>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => removeItem(item.product.id)}
                    className="text-shark-steel hover:text-red-500 transition-colors shrink-0 p-1 self-start"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}

              <div className="flex items-center justify-between pt-2">
                <Link href="/products" className="btn-ghost text-sm">
                  <ArrowLeft size={15} />
                  Continue Shopping
                </Link>
                <button
                  onClick={clearCart}
                  className="text-xs text-shark-steel hover:text-red-500 transition-colors font-medium"
                >
                  Clear Cart
                </button>
              </div>
            </div>

            {/* Summary */}
            <div>
              <OrderSummary />
              <button
                onClick={() => setStep("shipping")}
                className="w-full btn-primary-lg justify-center mt-4 text-base"
              >
                Proceed to Shipping
                <ChevronRight size={18} />
              </button>
              <div className="flex items-center justify-center gap-2 mt-3 text-xs text-shark-steel">
                <Lock size={12} />
                Secure checkout — TLS encrypted
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  /* ── STEP: SHIPPING ── */
  if (step === "shipping") {
    return (
      <div className="max-w-screen-xl mx-auto px-6 py-8">
        <div className="mb-6">
          <StepIndicator step="shipping" />
          <h1 className="text-2xl font-extrabold text-shark-navy mt-4 flex items-center gap-2">
            <Truck size={22} className="text-shark-orange" />
            Shipping Information
          </h1>
        </div>

        <div className="grid lg:grid-cols-3 gap-7">
          <div className="lg:col-span-2">
            <div className="card p-6">
              <h2 className="font-bold text-shark-navy mb-5">Delivery Address</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-shark-navy mb-1.5">Company Name</label>
                  <input className="input" defaultValue={shipping.companyName} />
                </div>
                <div>
                  <label className="block text-xs font-bold text-shark-navy mb-1.5">Contact Name</label>
                  <input className="input" defaultValue={shipping.contactName} />
                </div>
                <div>
                  <label className="block text-xs font-bold text-shark-navy mb-1.5">Phone</label>
                  <input className="input" defaultValue={shipping.phone} />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-shark-navy mb-1.5">Email</label>
                  <input className="input" defaultValue={shipping.email} type="email" />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-shark-navy mb-1.5">Street Address</label>
                  <input className="input" defaultValue={shipping.address} />
                </div>
                <div>
                  <label className="block text-xs font-bold text-shark-navy mb-1.5">City</label>
                  <input className="input" defaultValue={shipping.city} />
                </div>
                <div>
                  <label className="block text-xs font-bold text-shark-navy mb-1.5">Province</label>
                  <select className="input" defaultValue={shipping.province}>
                    {CANADIAN_PROVINCES.map((p) => (
                      <option key={p}>{p}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-shark-navy mb-1.5">Postal Code</label>
                  <input className="input" defaultValue={shipping.postalCode} />
                </div>
                <div>
                  <label className="block text-xs font-bold text-shark-navy mb-1.5">Country</label>
                  <input className="input" defaultValue={shipping.country} disabled />
                </div>
              </div>

              {/* Shipping method */}
              <div className="mt-6 pt-6 border-t border-shark-steel-100">
                <h3 className="font-bold text-shark-navy mb-3 text-sm">Shipping Method</h3>
                <div className="space-y-2">
                  {[
                    { id: "standard", label: "Standard Ground (2–5 business days)", price: shippingCost === 0 ? "FREE" : "$24.95" },
                    { id: "express", label: "Express 2-Day", price: "$49.95" },
                    { id: "overnight", label: "Overnight Courier", price: "$89.95" },
                  ].map((method) => (
                    <label key={method.id} className="flex items-center justify-between p-3 border border-shark-steel-200 rounded-lg cursor-pointer hover:border-shark-orange/50 transition-colors">
                      <div className="flex items-center gap-2.5">
                        <input
                          type="radio"
                          name="shippingMethod"
                          defaultChecked={method.id === "standard"}
                          className="accent-shark-orange"
                        />
                        <span className="text-sm font-medium text-shark-navy">{method.label}</span>
                      </div>
                      <span className={`text-sm font-bold ${method.price === "FREE" ? "text-green-600" : "text-shark-navy"}`}>
                        {method.price}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex justify-between mt-5">
              <button onClick={() => setStep("cart")} className="btn-secondary text-sm">
                <ArrowLeft size={15} /> Back to Cart
              </button>
              <button onClick={() => setStep("payment")} className="btn-primary">
                Continue to Payment <ChevronRight size={16} />
              </button>
            </div>
          </div>

          <div>
            <OrderSummary />
          </div>
        </div>
      </div>
    );
  }

  /* ── STEP: PAYMENT ── */
  if (step === "payment") {
    return (
      <div className="max-w-screen-xl mx-auto px-6 py-8">
        <div className="mb-6">
          <StepIndicator step="payment" />
          <h1 className="text-2xl font-extrabold text-shark-navy mt-4 flex items-center gap-2">
            <CreditCard size={22} className="text-shark-orange" />
            Payment Method
          </h1>
        </div>

        <div className="grid lg:grid-cols-3 gap-7">
          <div className="lg:col-span-2 space-y-4">
            {/* Payment method selection */}
            <div className="card p-5">
              <h2 className="font-bold text-shark-navy mb-4">Select Payment Method</h2>
              <div className="space-y-3">
                {PAYMENT_METHODS.map((method) => (
                  <button
                    key={method.id}
                    onClick={() => setPaymentMethod(method.id)}
                    className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left ${
                      paymentMethod === method.id
                        ? "border-shark-orange bg-orange-50"
                        : "border-shark-steel-200 hover:border-shark-orange/40 bg-white"
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        paymentMethod === method.id
                          ? "bg-shark-orange text-white"
                          : "bg-shark-steel-100 text-shark-steel"
                      }`}
                    >
                      {method.icon}
                    </div>
                    <div className="flex-1">
                      <div className="font-bold text-shark-navy text-sm">{method.label}</div>
                      <div className="text-xs text-shark-steel mt-0.5">{method.desc}</div>
                    </div>
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                        paymentMethod === method.id ? "border-shark-orange" : "border-shark-steel-200"
                      }`}
                    >
                      {paymentMethod === method.id && (
                        <div className="w-2.5 h-2.5 rounded-full bg-shark-orange" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Payment details panel */}
            {paymentMethod === "credit_card" && (
              <div className="card p-5 animate-slide-up">
                <h3 className="font-bold text-shark-navy mb-4 text-sm flex items-center gap-2">
                  <Lock size={14} className="text-shark-orange" />
                  Card Details
                </h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-shark-navy mb-1.5">Card Number</label>
                    <input className="input font-mono" defaultValue={cardInfo.number} placeholder="•••• •••• •••• ••••" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-shark-navy mb-1.5">Name on Card</label>
                    <input className="input" defaultValue={cardInfo.name} />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-shark-navy mb-1.5">Expiry</label>
                      <input className="input font-mono" defaultValue={cardInfo.expiry} placeholder="MM/YY" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-shark-navy mb-1.5">CVV</label>
                      <input className="input font-mono" defaultValue={cardInfo.cvv} placeholder="•••" />
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-4 text-xs text-shark-steel">
                  <Shield size={13} className="text-green-600" />
                  <span>256-bit SSL encryption · PCI DSS compliant</span>
                </div>
              </div>
            )}

            {paymentMethod === "corporate" && (
              <div className="card p-5 animate-slide-up">
                <h3 className="font-bold text-shark-navy mb-3 text-sm">Corporate Account Details</h3>
                <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-green-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-green-800 text-sm">Account Verified</div>
                      <div className="text-green-700 text-xs mt-1">
                        Titan Manufacturing Inc. · Account #CA-00487
                        <br />
                        Credit limit: $50,000 CAD · Available: $43,200
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-4">
                  <label className="block text-xs font-bold text-shark-navy mb-1.5">PO Number (Optional)</label>
                  <input className="input" placeholder="e.g. PO-2025-0847" />
                </div>
              </div>
            )}

            {paymentMethod === "net30" && (
              <div className="card p-5 animate-slide-up">
                <h3 className="font-bold text-shark-navy mb-3 text-sm">Net 30 Application</h3>
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-4">
                  <div className="flex items-start gap-2.5">
                    <FileText size={16} className="text-amber-600 shrink-0 mt-0.5" />
                    <div className="text-amber-800 text-xs">
                      <strong>Approval required.</strong> Your application will be reviewed within
                      1–2 business days. You'll receive an email confirmation once approved.
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-shark-navy mb-1.5">Business Legal Name</label>
                    <input className="input" defaultValue={shipping.companyName} />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-shark-navy mb-1.5">Business Number (BN)</label>
                    <input className="input" placeholder="e.g. 123456789RT0001" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-shark-navy mb-1.5">Years in Business</label>
                    <select className="input">
                      <option>Under 1 year</option>
                      <option>1–3 years</option>
                      <option>3–10 years</option>
                      <option>10+ years</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-shark-navy mb-1.5">Annual Revenue (approx.)</label>
                    <select className="input">
                      <option>Under $500K</option>
                      <option>$500K – $2M</option>
                      <option>$2M – $10M</option>
                      <option>$10M+</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            <div className="flex justify-between mt-5">
              <button onClick={() => setStep("shipping")} className="btn-secondary text-sm">
                <ArrowLeft size={15} /> Back
              </button>
              <button onClick={() => setStep("review")} className="btn-primary">
                Review Order <ChevronRight size={16} />
              </button>
            </div>
          </div>

          <div>
            <OrderSummary />
          </div>
        </div>
      </div>
    );
  }

  /* ── STEP: REVIEW ── */
  if (step === "review") {
    const selectedMethod = PAYMENT_METHODS.find((m) => m.id === paymentMethod)!;
    return (
      <div className="max-w-screen-xl mx-auto px-6 py-8">
        <div className="mb-6">
          <StepIndicator step="review" />
          <h1 className="text-2xl font-extrabold text-shark-navy mt-4">Review & Confirm</h1>
        </div>

        <div className="grid lg:grid-cols-3 gap-7">
          <div className="lg:col-span-2 space-y-4">
            {/* Items review */}
            <div className="card p-5">
              <h3 className="font-bold text-shark-navy mb-4 text-sm">
                Items ({items.reduce((a, i) => a + i.quantity, 0)} total)
              </h3>
              <div className="space-y-3">
                {items.map((item) => (
                  <div key={item.product.id} className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg overflow-hidden border border-shark-steel-200 shrink-0">
                      <ProductImage category={item.product.category} name={item.product.name} size="sm" className="w-full h-full" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-shark-navy truncate">{item.product.name}</p>
                      <p className="text-xs text-shark-steel">Qty: {item.quantity} × ${item.unitPrice.toFixed(2)}</p>
                    </div>
                    <span className="font-bold text-shark-navy text-sm shrink-0">
                      ${(item.quantity * item.unitPrice).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Shipping review */}
            <div className="card p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-shark-navy text-sm">Shipping To</h3>
                <button onClick={() => setStep("shipping")} className="text-xs text-shark-orange hover:underline font-semibold">Edit</button>
              </div>
              <p className="text-sm font-semibold text-shark-navy">{shipping.companyName}</p>
              <p className="text-sm text-shark-steel">{shipping.contactName}</p>
              <p className="text-sm text-shark-steel">{shipping.address}</p>
              <p className="text-sm text-shark-steel">{shipping.city}, {shipping.province} {shipping.postalCode}</p>
              <p className="text-sm text-shark-steel">{shipping.country}</p>
            </div>

            {/* Payment review */}
            <div className="card p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-shark-navy text-sm">Payment Method</h3>
                <button onClick={() => setStep("payment")} className="text-xs text-shark-orange hover:underline font-semibold">Edit</button>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-shark-orange/10 flex items-center justify-center text-shark-orange">
                  {selectedMethod.icon}
                </div>
                <div>
                  <p className="font-semibold text-shark-navy text-sm">{selectedMethod.label}</p>
                  <p className="text-xs text-shark-steel">{selectedMethod.desc}</p>
                </div>
              </div>
            </div>

            <div className="flex justify-between mt-5">
              <button onClick={() => setStep("payment")} className="btn-secondary text-sm">
                <ArrowLeft size={15} /> Back
              </button>
              <button
                onClick={() => { setStep("confirmed"); clearCart(); }}
                className="btn-primary-lg"
              >
                <Lock size={16} />
                {paymentMethod === "net30" ? "Submit Application" : "Place Order"}
              </button>
            </div>
          </div>

          <div>
            <div className="card p-5">
              <OrderSummary compact />
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ── STEP: CONFIRMED ── */
  if (step === "confirmed") {
    const orderNum = `SS-2025-${Math.floor(Math.random() * 90000 + 10000)}`;
    return (
      <div className="max-w-screen-xl mx-auto px-6 py-16 text-center">
        <div className="max-w-lg mx-auto">
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={40} className="text-green-600" />
          </div>
          <h1 className="text-3xl font-extrabold text-shark-navy mb-2">
            {paymentMethod === "net30" ? "Application Submitted!" : "Order Confirmed!"}
          </h1>
          <p className="text-shark-steel mb-1">
            {paymentMethod === "net30"
              ? "Your Net 30 application is under review. We'll email you within 1–2 business days."
              : "Your order has been placed and is being processed."}
          </p>
          <div className="inline-block bg-shark-steel-100 border border-shark-steel-200 rounded-xl px-6 py-3 mt-4 mb-8">
            <p className="text-xs text-shark-steel">Order number</p>
            <p className="text-xl font-extrabold text-shark-navy font-mono">{orderNum}</p>
          </div>
          <div className="card p-5 text-left mb-8">
            <div className="flex items-start gap-3">
              <Truck size={18} className="text-shark-orange shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-shark-navy text-sm">Estimated Delivery</p>
                <p className="text-xs text-shark-steel mt-0.5">
                  {shipping.companyName} · {shipping.city}, {shipping.province}
                  <br />2–3 business days · Standard Ground
                </p>
              </div>
            </div>
          </div>
          <div className="flex gap-3 justify-center">
            <Link href="/products" className="btn-primary">
              Continue Shopping
            </Link>
            <button className="btn-secondary text-sm">
              Download Invoice
            </button>
          </div>
          <p className="text-xs text-shark-steel mt-6">
            A confirmation has been sent to {shipping.email}
          </p>
          <div className="mt-6 inline-flex items-center gap-2 bg-shark-orange/10 border border-shark-orange/20 px-4 py-2 rounded-full text-xs font-semibold text-shark-orange">
            ● DEMO — No real order was placed
          </div>
        </div>
      </div>
    );
  }

  return null;
}
