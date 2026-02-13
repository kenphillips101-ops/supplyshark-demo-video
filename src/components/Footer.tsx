import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from "lucide-react";

const FOOTER_LINKS = {
  Products: [
    "Hand Protection",
    "Eye & Face Protection",
    "Respiratory Protection",
    "Head Protection",
    "Foot & Leg Protection",
    "High Visibility",
    "Lockout / Tagout",
    "First Aid",
  ],
  "For Business": [
    "Corporate Accounts",
    "Volume Pricing",
    "Net 30 Terms",
    "Vendor Managed Inventory",
    "Custom Kitting",
    "Safety Program Support",
    "Account Management",
  ],
  Company: [
    "About SupplyShark",
    "Why SupplyShark",
    "Careers",
    "Press",
    "Blog",
    "Sustainability",
  ],
  Support: [
    "Order Tracking",
    "Returns & Exchanges",
    "SDS / Spec Sheets",
    "Compliance Docs",
    "Contact Us",
    "FAQs",
  ],
};

export default function Footer() {
  return (
    <footer className="bg-shark-navy text-white">
      {/* CTA band */}
      <div className="bg-shark-orange">
        <div className="max-w-screen-2xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-white font-bold text-xl">Ready to streamline your procurement?</h3>
            <p className="text-white/80 mt-1 text-sm">
              Open a corporate account and unlock volume pricing, Net 30 terms, and a dedicated account rep.
            </p>
          </div>
          <div className="flex gap-3 shrink-0">
            <button className="bg-white text-shark-orange font-bold px-6 py-3 rounded-lg hover:bg-shark-steel-100 transition-colors text-sm shadow-md">
              Open Account
            </button>
            <button className="border-2 border-white/60 text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/10 transition-colors text-sm">
              Get a Quote
            </button>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-screen-2xl mx-auto px-6 py-14">
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-10">
          {/* Brand column */}
          <div className="col-span-2">
            <div className="mb-4">
              <Image
                src="/logo.png"
                alt="SupplyShark"
                width={148}
                height={48}
                className="h-10 w-auto object-contain brightness-0 invert"
              />
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Quality industrial safety supplies for every Canadian business. Volume pricing, CSA-certified products, and
              dedicated account management.
            </p>
            <div className="space-y-2.5 text-sm text-white/60">
              <div className="flex items-center gap-2.5">
                <Phone size={14} className="text-shark-orange shrink-0" />
                <span>1-800-555-SHARK</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail size={14} className="text-shark-orange shrink-0" />
                <span>orders@supplyshark.ca</span>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin size={14} className="text-shark-orange shrink-0 mt-0.5" />
                <span>Toronto, ON · Calgary, AB · Vancouver, BC</span>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              {[Linkedin, Twitter, Facebook].map((Icon, i) => (
                <button
                  key={i}
                  className="w-8 h-8 rounded-lg bg-white/10 hover:bg-shark-orange flex items-center justify-center transition-colors"
                >
                  <Icon size={14} className="text-white" />
                </button>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
            <div key={heading}>
              <p className="text-xs font-bold tracking-widest uppercase text-white/40 mb-4">{heading}</p>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <Link href="#" className="text-sm text-white/60 hover:text-white transition-colors">
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-screen-2xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/40">
          <span>© 2025 SupplyShark Canada Inc. All rights reserved.</span>
          <div className="flex items-center gap-1 bg-shark-orange/20 border border-shark-orange/30 px-3 py-1.5 rounded-full">
            <span className="text-shark-orange font-bold animate-pulse">● DEMO</span>
            <span className="text-white/50 ml-1">UI-only. No real transactions.</span>
          </div>
          <div className="flex gap-5">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Use</Link>
            <Link href="#" className="hover:text-white transition-colors">Accessibility</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
