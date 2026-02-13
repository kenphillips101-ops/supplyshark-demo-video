type Props = {
  category: string;
  name: string;
  size?: "sm" | "md" | "lg";
  className?: string;
};

const CATEGORY_COLORS: Record<string, { bg: string; accent: string; icon: string }> = {
  "Hand Protection": {
    bg: "#EFF6FF",
    accent: "#3B82F6",
    icon: `<path d="M9 11V6a1 1 0 0 1 2 0v5m0 0V5a1 1 0 0 1 2 0v6m0 0V6a1 1 0 0 1 2 0v5m0 0v-2a1 1 0 0 1 2 0v4a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6v-1a1 1 0 0 1 2 0" stroke="#3B82F6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`,
  },
  "Eye & Face Protection": {
    bg: "#F0FDF4",
    accent: "#22C55E",
    icon: `<circle cx="12" cy="12" r="3" stroke="#22C55E" stroke-width="1.5" fill="none"/><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z" stroke="#22C55E" stroke-width="1.5" fill="none"/>`,
  },
  "Head Protection": {
    bg: "#FFFBEB",
    accent: "#F59E0B",
    icon: `<path d="M12 2C8 2 5 5 5 9v2H3v2h2v1a7 7 0 0 0 14 0v-1h2v-2h-2V9c0-4-3-7-7-7z" stroke="#F59E0B" stroke-width="1.5" fill="none"/>`,
  },
  "Respiratory Protection": {
    bg: "#FFF1F2",
    accent: "#EF4444",
    icon: `<path d="M12 8c-2.2 0-4 1.8-4 4s1.8 4 4 4 4-1.8 4-4-1.8-4-4-4z" stroke="#EF4444" stroke-width="1.5" fill="none"/><path d="M4 12a8 8 0 0 1 16 0" stroke="#EF4444" stroke-width="1.5" stroke-linecap="round" fill="none"/>`,
  },
  "Foot & Leg Protection": {
    bg: "#FDF4FF",
    accent: "#A855F7",
    icon: `<path d="M5 20h14M5 20l3-8h8l3 8M8 12V8a4 4 0 0 1 8 0v4" stroke="#A855F7" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  },
  "High Visibility": {
    bg: "#FEFCE8",
    accent: "#EAB308",
    icon: `<path d="M12 3v2m0 14v2M3 12H1m22 0h-2M5.6 5.6 4.2 4.2m15.6 15.6-1.4-1.4M5.6 18.4l-1.4 1.4M19.8 4.2l-1.4 1.4" stroke="#EAB308" stroke-width="1.5" stroke-linecap="round"/><circle cx="12" cy="12" r="4" stroke="#EAB308" stroke-width="1.5" fill="none"/>`,
  },
  "Lockout / Tagout": {
    bg: "#FFF7ED",
    accent: "#F97316",
    icon: `<rect x="7" y="11" width="10" height="8" rx="2" stroke="#F97316" stroke-width="1.5" fill="none"/><path d="M9 11V8a3 3 0 0 1 6 0v3" stroke="#F97316" stroke-width="1.5" stroke-linecap="round" fill="none"/>`,
  },
  "First Aid": {
    bg: "#FFF1F2",
    accent: "#F43F5E",
    icon: `<rect x="3" y="3" width="18" height="18" rx="3" stroke="#F43F5E" stroke-width="1.5" fill="none"/><path d="M12 8v8M8 12h8" stroke="#F43F5E" stroke-width="2" stroke-linecap="round"/>`,
  },
  "Janitorial & Sanitation": {
    bg: "#F0FDFA",
    accent: "#14B8A6",
    icon: `<path d="M7 8h10M7 12h10M7 16h6" stroke="#14B8A6" stroke-width="1.5" stroke-linecap="round"/><rect x="4" y="4" width="16" height="16" rx="2" stroke="#14B8A6" stroke-width="1.5" fill="none"/>`,
  },
};

const DEFAULT_STYLE = {
  bg: "#F8FAFC",
  accent: "#64748B",
  icon: `<rect x="4" y="4" width="16" height="16" rx="2" stroke="#64748B" stroke-width="1.5" fill="none"/>`,
};

export default function ProductImage({ category, name, size = "md", className = "" }: Props) {
  const style = CATEGORY_COLORS[category] ?? DEFAULT_STYLE;
  const dims = { sm: 80, md: 160, lg: 320 };
  const d = dims[size];

  return (
    <div
      className={`flex items-center justify-center overflow-hidden ${className}`}
      style={{ background: style.bg, width: "100%", height: "100%" }}
    >
      <svg
        width={d * 0.45}
        height={d * 0.45}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        dangerouslySetInnerHTML={{ __html: style.icon }}
      />
    </div>
  );
}
