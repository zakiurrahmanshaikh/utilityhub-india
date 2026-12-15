const rawUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://smarttoolhub.in";

export const site = {
  name: "SmartToolHub India",
  brandShort: "SmartToolHub",
  tagline: "Free Online Calculators & Browser Utilities for India",
  description:
    "Free browser-based calculators and utilities by SmartToolHub India for GST, Zakat, profit margin, landing cost & break-even, retail math (sell-through, WOS, GMROI, OTB), land area conversion, unit price & pack comparison, invoice/receipt splitter, JPG to PDF, UPI QR codes, image resizing, and everyday math in Indian Rupees (₹).",
  url: rawUrl.replace(/\/$/, ""),
  adsenseClient: process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "",
  adsenseSlot: process.env.NEXT_PUBLIC_ADSENSE_SLOT || "",
};

export function abs(path = "/"): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${site.url}${clean === "/" ? "" : clean}`;
}
