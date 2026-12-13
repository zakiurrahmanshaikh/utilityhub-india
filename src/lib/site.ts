const rawUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://smarttoolhub.in";

export const site = {
  name: "SmartToolHub India",
  brandShort: "SmartToolHub",
  tagline: "Free Online Calculators & Seller Profit Tools for India",
  description:
    "Free online calculators by SmartToolHub India for GST, Zakat, profit margin, retail math (sell-through, WOS, GMROI, OTB), Amazon, Flipkart & Meesho seller fees, and everyday math in Indian Rupees (₹).",
  url: rawUrl.replace(/\/$/, ""),
  adsenseClient: process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "",
  adsenseSlot: process.env.NEXT_PUBLIC_ADSENSE_SLOT || "",
};

export function abs(path = "/"): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${site.url}${clean === "/" ? "" : clean}`;
}
