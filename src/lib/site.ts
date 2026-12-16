const rawUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://smarttoolhub.in";

export const site = {
  name: "SmartToolHub India",
  brandShort: "SmartToolHub",
  tagline: "Free Calculators, Converters & Browser Utilities for India & Worldwide",
  description:
    "Free browser-based calculators and utilities for users in India and worldwide—covering word & character counting, unit conversion, GST, invoice generation, Zakat, profit margin, landing cost & break-even, retail math (sell-through, WOS, GMROI, OTB), JPG/PNG to PDF, image KB compression, QR codes, and more.",
  url: rawUrl.replace(/\/$/, ""),
  adsenseClient: process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "",
  adsenseSlot: process.env.NEXT_PUBLIC_ADSENSE_SLOT || "",
};

export function abs(path = "/"): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${site.url}${clean === "/" ? "" : clean}`;
}
