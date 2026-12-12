export interface Category {
  slug: string;
  name: string;
  icon: string;
  description: string;
}

export interface ToolFaq {
  q: string;
  a: string;
}

export interface ToolItem {
  slug: string;
  name: string;
  category: string;
  description: string;
  keywords: string[];
  popular?: boolean;
  latest?: boolean;
  howTo?: string[];
  faqs?: ToolFaq[];
}

export type Tool = ToolItem;

export const categories: Category[] = [
  {
    slug: "islamic",
    name: "Islamic Tools",
    icon: "🌙",
    description: "Calculators for Zakat and related calculations in Indian Rupees.",
  },
  {
    slug: "business",
    name: "Business Tools",
    icon: "🧾",
    description: "GST, profit margin, discount, and percentage calculators for Indian businesses.",
  },
  {
    slug: "ecommerce",
    name: "Ecommerce Tools",
    icon: "📦",
    description: "Net profit and fee calculators for Amazon India, Flipkart, and Meesho sellers.",
  },
  {
    slug: "daily-utility",
    name: "Daily Utility Tools",
    icon: "🧮",
    description: "Everyday calculators including age and quick percentage math.",
  },
];

export const tools: ToolItem[] = [
  {
    slug: "gst-calculator",
    name: "GST Calculator",
    category: "business",
    description: "Calculate inclusive or exclusive GST amounts with CGST and SGST breakdown.",
    keywords: ["gst", "cgst", "sgst", "tax", "india"],
    popular: true,
    latest: true,
  },
  {
    slug: "zakat-calculator",
    name: "Zakat Calculator",
    category: "islamic",
    description: "Calculate annual Zakat on savings, gold, silver, and business assets in ₹.",
    keywords: ["zakat", "islamic", "nisab", "gold", "silver"],
    popular: true,
    latest: true,
  },
  {
    slug: "profit-margin-calculator",
    name: "Profit Margin Calculator",
    category: "business",
    description: "Find gross margin percentage, markup, and profit from cost and selling price.",
    keywords: ["margin", "profit", "markup", "business"],
    popular: true,
  },
  {
    slug: "discount-calculator",
    name: "Discount Calculator",
    category: "business",
    description: "Compute final discounted price and savings from MRP and discount percentage.",
    keywords: ["discount", "offer", "mrp", "savings"],
    popular: false,
  },
  {
    slug: "percentage-calculator",
    name: "Percentage Calculator",
    category: "daily-utility",
    description: "Calculate percentage of a number, percentage change, and percentage difference.",
    keywords: ["percentage", "percent", "change", "math"],
    popular: false,
  },
  {
    slug: "age-calculator",
    name: "Age Calculator",
    category: "daily-utility",
    description: "Calculate exact age in years, months, and days from date of birth.",
    keywords: ["age", "dob", "birthday", "years"],
    popular: true,
  },
  {
    slug: "amazon-india-fee-calculator",
    name: "Amazon India Fee Calculator",
    category: "ecommerce",
    description: "Estimate net payout and seller fees for Amazon India orders in ₹.",
    keywords: ["amazon", "amazon india", "seller", "fees", "payout"],
    popular: true,
    latest: true,
  },
  {
    slug: "flipkart-fee-calculator",
    name: "Flipkart Seller Fee Calculator",
    category: "ecommerce",
    description:
      "Estimate Flipkart commission, collection fee, fixed fee, shipping, GST on fees, net payout, profit and margin after returns in ₹.",
    keywords: ["flipkart", "flipkart seller fees", "commission", "collection fee", "payout", "profit", "returns"],
    popular: true,
    latest: true,
    howTo: [
      "Enter your selling price and product cost in rupees.",
      "Replace the example commission, collection, fixed and shipping fees with the figures from your Flipkart Seller Hub fee preview.",
      "Set the GST rate charged on fees and your expected return rate.",
      "Read the net payout, expected profit after returns, margin and break-even figures.",
    ],
    faqs: [
      {
        q: "What fees does Flipkart charge sellers?",
        a: "Typically a commission as a percentage of the price, a fixed fee, a collection fee, a shipping fee based on weight and delivery zone, reverse shipping on returns, and GST on these fees. Rates vary by category and price, so check your Seller Hub fee preview.",
      },
      {
        q: "Are the default fee values accurate?",
        a: "No. The defaults of 8% commission, 2% collection fee, ₹10 fixed fee and ₹60 shipping are placeholders. Replace each one with the figures that apply to your product.",
      },
      {
        q: "Is GST charged on Flipkart fees?",
        a: "Marketplace fees typically attract GST, which the calculator sets at 18% by default. Registered sellers may be able to claim input tax credit on it, so confirm with your Chartered Accountant.",
      },
      {
        q: "How does the calculator treat returns?",
        a: "Each returned order is assumed to earn no profit and to lose the fixed and shipping fees plus GST. Real return charges can be higher, for example when stock comes back damaged, so adjust your inputs to match your experience.",
      },
      {
        q: "How do I find my break-even selling price?",
        a: "The calculator shows it for delivered orders: product cost plus fixed and shipping fees with GST, divided by one minus the percentage fees with GST. Selling below it loses money on every delivered order.",
      },
      {
        q: "Should I remove GST from the selling price first?",
        a: "If you are GST-registered, yes. The tax in the customer price is owed to the government, so enter the price excluding GST to see your true profit. Use the GST Calculator to find the base price.",
      },
      {
        q: "Does the calculator include ads, packaging and tax deductions at source?",
        a: "No. Advertising, packaging, storage and any tax deducted at source are not included. Subtract your own estimates from the profit shown for a more realistic figure.",
      },
      {
        q: "How often do Flipkart fees change?",
        a: "Fee structures are updated from time to time and differ by category. Review your numbers whenever Flipkart announces a change.",
      },
    ],
  },
  {
    slug: "meesho-profit-calculator",
    name: "Meesho Profit Calculator",
    category: "ecommerce",
    description: "Calculate net profit per order for Meesho resellers and suppliers in ₹.",
    keywords: ["meesho", "profit", "reseller", "supplier", "ecommerce"],
    latest: true,
  },
];

export function popularTools(): ToolItem[] {
  return tools.filter((t) => t.popular);
}

export function latestTools(): ToolItem[] {
  return tools.filter((t) => t.latest);
}

export function getToolBySlug(slug: string): ToolItem | undefined {
  return tools.find((t) => t.slug === slug);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getToolsByCategory(categorySlug: string): ToolItem[] {
  return tools.filter((t) => t.category === categorySlug);
}

export function getCategory(slug: string): Category | undefined {
  return getCategoryBySlug(slug);
}

export function toolsInCategory(categorySlug: string): ToolItem[] {
  return getToolsByCategory(categorySlug);
}
