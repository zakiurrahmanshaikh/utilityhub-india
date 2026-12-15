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
    name: "Business & Retail Math Tools",
    icon: "🧾",
    description:
      "GST, EMI, profit margin, sell-through, weeks of supply (WOS), GMROI, open-to-buy (OTB), discount, and percentage calculators.",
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
    description:
      "Fast browser-based utilities including UPI & QR code generator, JPEG/image resizer, age calculator, and percentage math.",
  },
];

export const tools: ToolItem[] = [
  {
    slug: "gst-calculator",
    name: "GST Calculator",
    category: "business",
    description:
      "Calculate GST-exclusive base price, GST-inclusive total, CGST & SGST split, and reverse GST in Indian Rupees (₹).",
    keywords: ["gst calculator india", "cgst sgst calculator", "inclusive exclusive gst", "reverse gst", "gst tax"],
    popular: true,
    latest: true,
    howTo: [
      "Choose whether your entered amount is GST-exclusive (add GST) or GST-inclusive (extract GST).",
      "Enter the price in rupees (₹) and select a common Indian GST slab (5%, 12%, 18%, 28%) or enter a custom rate.",
      "Review the base amount, total GST, and equal CGST + SGST split.",
    ],
    faqs: [
      {
        q: "How does inclusive vs. exclusive GST calculation work?",
        a: "For exclusive GST, GST = Base × (Rate / 100) and Total = Base + GST. For inclusive GST, Base = Total / (1 + Rate / 100) and GST = Total − Base.",
      },
      {
        q: "How are CGST and SGST calculated for intra-state sales?",
        a: "For intra-state supplies in India, the total GST rate is split equally into half CGST and half SGST.",
      },
    ],
  },
  {
    slug: "emi-calculator",
    name: "Loan EMI Calculator",
    category: "business",
    description:
      "Calculate monthly loan EMI, total interest payable, and total repayment in Indian Rupees (₹) for home, business, auto, or personal loans.",
    keywords: ["emi calculator india", "loan emi calculator", "monthly emi", "home loan emi", "interest calculator"],
    popular: true,
    latest: true,
    howTo: [
      "Enter the loan principal in rupees (₹), annual interest rate (%), and loan tenure in months or years.",
      "Review the exact monthly EMI, total interest cost, and total payment over the full tenure.",
    ],
    faqs: [
      {
        q: "How is monthly EMI calculated?",
        a: "EMI = [P × r × (1 + r)^n] ÷ [(1 + r)^n − 1], where P is principal, r is monthly interest rate (annual rate ÷ 12 ÷ 100), and n is total monthly installments.",
      },
      {
        q: "How does tenure affect total interest?",
        a: "A longer tenure lowers monthly EMI but increases total interest paid over the life of the loan.",
      },
    ],
  },
  {
    slug: "zakat-calculator",
    name: "Zakat Calculator",
    category: "islamic",
    description:
      "Calculate 2.5% annual Zakat on cash, bank savings, gold, silver, receivables, and business stock in Indian Rupees (₹).",
    keywords: ["zakat calculator india", "zakat on gold silver", "nisab calculator", "2.5 zakat", "islamic finance"],
    popular: true,
    latest: true,
    howTo: [
      "Enter cash, bank balances, gold/silver value, investments, receivables, and business inventory in ₹.",
      "Enter short-term liabilities/debts due and your chosen Nisab threshold in ₹.",
      "Check net Zakatable wealth and 2.5% Zakat payable once net assets meet or exceed Nisab.",
    ],
    faqs: [
      {
        q: "What is the standard Zakat rate on net Zakatable assets?",
        a: "The standard Zakat rate on eligible net wealth held for a lunar year above Nisab is 2.5% (1/40th).",
      },
      {
        q: "Can I adjust the Nisab threshold in rupees?",
        a: "Yes. Because gold and silver market prices in ₹ fluctuate, you can enter your current Nisab amount directly.",
      },
    ],
  },
  {
    slug: "profit-margin-calculator",
    name: "Profit Margin Calculator",
    category: "business",
    description:
      "Calculate gross profit in ₹, gross margin %, markup %, and target selling price for a desired margin.",
    keywords: ["profit margin calculator", "gross margin vs markup", "selling price margin", "business profit"],
    popular: true,
    howTo: [
      "Enter your product/sourcing cost (₹), selling price (₹), and target margin %.",
      "Compare gross profit in ₹, gross margin % (on selling price), and markup % (on cost).",
      "Use the target margin selling price to price new SKUs accurately.",
    ],
    faqs: [
      {
        q: "What is the difference between gross margin % and markup %?",
        a: "Gross margin % divides profit by selling price ((Price − Cost) / Price × 100), whereas markup % divides profit by cost ((Price − Cost) / Cost × 100).",
      },
      {
        q: "How do I calculate selling price for a target gross margin?",
        a: "Target Selling Price = Cost ÷ (1 − Target Margin % ÷ 100). For example, a ₹600 cost at a 25% gross margin requires ₹800.",
      },
    ],
  },
  {
    slug: "retail-merchandise-math-calculator",
    name: "Retail Math Calculator (Sell-Through, WOS, GMROI & OTB)",
    category: "business",
    description:
      "Merchandise planning calculator for Sell-Through %, Weeks of Supply (WOS), Inventory Turnover, GMROI, and Open-to-Buy (OTB) budget in ₹.",
    keywords: [
      "retail math calculator",
      "sell through percentage",
      "weeks of supply wos",
      "gmroi calculator",
      "open to buy otb",
      "inventory turnover",
      "merchandise planning",
    ],
    popular: true,
    latest: true,
    howTo: [
      "Enter opening stock units, sold units, closing stock units, average weekly sales units, and gross margin %.",
      "Enter planned sales (₹), planned markdowns (₹), ending inventory target (₹), and on-order + on-hand stock (₹) for OTB.",
      "Review Sell-Through %, Weeks of Supply (WOS), GMROI, and Open-to-Buy (OTB) budget instantly.",
    ],
    faqs: [
      {
        q: "How is Sell-Through % calculated in retail merchandise planning?",
        a: "Sell-Through % = (Units Sold / (Units Sold + Closing Stock Units)) × 100 (or Units Sold / Opening Stock Units depending on period convention).",
      },
      {
        q: "What do Weeks of Supply (WOS) and GMROI tell a merchandise planner?",
        a: "Weeks of Supply (WOS = Closing Stock Units / Average Weekly Sales Units) shows how many weeks current stock will last, while GMROI (Gross Margin ₹ / Average Inventory Cost ₹) measures gross profit return per rupee invested in inventory.",
      },
      {
        q: "How is Open-to-Buy (OTB) calculated?",
        a: "Open-to-Buy (at retail/cost) = Planned Sales + Planned Markdowns + Planned Ending Stock − (On-Hand Stock + On-Order Stock).",
      },
    ],
  },
  {
    slug: "upi-qr-code-generator",
    name: "UPI & QR Code Generator",
    category: "daily-utility",
    description:
      "Generate QR codes in your browser for UPI payments (upi://pay), website URLs, Wi-Fi details, or text with instant SVG and PNG download.",
    keywords: ["upi qr code generator", "qr code generator online", "payment qr code", "free qr generator", "upi link qr"],
    popular: true,
    latest: true,
    howTo: [
      "Select UPI Payment, URL, Wi-Fi, or Plain Text and fill in the required fields.",
      "Verify the generated QR payload and download as PNG or SVG directly in your browser.",
    ],
    faqs: [
      {
        q: "Are my UPI ID or QR inputs uploaded to a server?",
        a: "No. QR generation runs locally in your browser without sending your payment details to our servers.",
      },
      {
        q: "Can I include a fixed rupee amount and note in a UPI QR code?",
        a: "Yes. Enter your UPI ID, payee name, optional amount in ₹, and transaction note to build a standard upi://pay link.",
      },
    ],
  },
  {
    slug: "jpeg-image-resizer",
    name: "JPEG & Image Resizer",
    category: "daily-utility",
    description:
      "Resize and compress JPEG or WebP images locally in your browser by pixel dimensions or quality presets without uploading files.",
    keywords: ["jpeg resizer", "image resizer online", "resize photo kb", "compress jpeg", "image dimensions"],
    popular: false,
    latest: true,
    howTo: [
      "Upload a local image file (JPG, PNG, or WebP) in your browser.",
      "Choose a preset or enter custom width/height and quality %, then download the resized JPEG/WebP.",
    ],
    faqs: [
      {
        q: "Are my photos uploaded to external servers?",
        a: "No. All resizing and compression run locally using HTML5 Canvas inside your browser.",
      },
      {
        q: "How do I reduce file size without heavy blur?",
        a: "Start by setting the target pixel dimensions needed for your form or listing, then adjust quality in small steps while checking the output size.",
      },
    ],
  },
  {
    slug: "discount-calculator",
    name: "Discount Calculator",
    category: "business",
    description:
      "Calculate final sale price, rupee savings, and stacked/extra discount impact from MRP in ₹.",
    keywords: ["discount calculator", "mrp discount", "sale price savings", "percentage off"],
    popular: false,
    howTo: [
      "Enter the original MRP/price in ₹ and the primary discount percentage.",
      "Optionally add an extra/coupon discount percentage to see combined effective savings.",
      "Check total savings in ₹ and final payable price.",
    ],
    faqs: [
      {
        q: "How are two consecutive discounts (e.g., 20% + 10%) calculated?",
        a: "Consecutive discounts apply sequentially: the second discount applies to the reduced price after the first discount, not simply added together.",
      },
      {
        q: "How do I find the effective combined discount % on stacked offers?",
        a: "Effective Discount % = (Total Rupee Savings ÷ Original MRP) × 100.",
      },
    ],
  },
  {
    slug: "percentage-calculator",
    name: "Percentage Calculator",
    category: "daily-utility",
    description:
      "Compute X% of Y, what % X is of Y, and percentage increase/decrease between two values.",
    keywords: ["percentage calculator", "percentage change", "percentage increase decrease", "percent of number"],
    popular: false,
    howTo: [
      "Enter Value A and Value B in the calculator.",
      "View A% of B, what percentage A is of B, and the percentage change from A to B.",
    ],
    faqs: [
      {
        q: "How is percentage change from A to B calculated?",
        a: "Percentage change is ((B − A) / |A|) × 100 when A is not zero.",
      },
      {
        q: "How do I find what percentage X is of Y?",
        a: "Divide X by Y and multiply by 100: (X ÷ Y) × 100.",
      },
    ],
  },
  {
    slug: "age-calculator",
    name: "Age Calculator",
    category: "daily-utility",
    description:
      "Calculate exact age in years, months, and days plus total days lived for any date of birth.",
    keywords: ["age calculator", "date of birth age", "years months days", "age on date"],
    popular: false,
    howTo: [
      "Select your Date of Birth and an optional 'As of Date' (defaults to today).",
      "View exact age in years, months, and days along with total days lived.",
    ],
    faqs: [
      {
        q: "Can I calculate age as of a specific past or future date?",
        a: "Yes. Change the 'Calculate Age As Of' date input to compute exact age on any selected date.",
      },
      {
        q: "How are varying month lengths and leap years handled?",
        a: "The calculator uses actual calendar dates and day differences so month and day counts match the calendar.",
      },
    ],
  },
  {
    slug: "amazon-india-fee-calculator",
    name: "Amazon India Fee Calculator",
    category: "ecommerce",
    description:
      "Estimate Amazon India referral fee, closing fee, shipping fee, GST on fees, net payout, and profit per order in ₹.",
    keywords: ["amazon india fee calculator", "amazon seller fees india", "referral fee closing fee", "amazon net payout"],
    popular: true,
    latest: false,
    howTo: [
      "Enter selling price (₹), product cost (₹), referral fee %, closing fee (₹), shipping fee (₹), and GST % on fees.",
      "Review total seller fees, GST on fees, net settlement payout, and net profit per order.",
    ],
    faqs: [
      {
        q: "Can I adjust referral %, closing fee, and shipping to match my Amazon India step?",
        a: "Yes. All fee and cost fields are editable so you can match your exact category referral slab, fulfillment mode, and weight/zone shipping.",
      },
      {
        q: "Why should I check GST on fees separately?",
        a: "Marketplace fees attract GST on top of the fee amount, reducing your net settlement payout unless offset by eligible input tax credit.",
      },
    ],
  },
  {
    slug: "flipkart-fee-calculator",
    name: "Flipkart Seller Fee Calculator",
    category: "ecommerce",
    description:
      "Estimate Flipkart commission, collection fee, fixed fee, shipping, GST on fees, net payout, profit and margin after returns in ₹.",
    keywords: ["flipkart", "flipkart seller fees", "commission", "collection fee", "payout", "profit", "returns"],
    popular: true,
    latest: false,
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
    ],
  },
  {
    slug: "meesho-profit-calculator",
    name: "Meesho Profit Calculator",
    category: "ecommerce",
    description:
      "Calculate Meesho supplier/reseller net profit per order after shipping/deductions, return rate impact, and margin in ₹.",
    keywords: ["meesho profit calculator", "meesho supplier margin", "meesho reseller profit", "meesho order profit"],
    popular: false,
    latest: false,
    howTo: [
      "Enter supplier/customer price (₹), sourcing cost (₹), shipping/deductions (₹), and expected return rate %.",
      "Inspect net profit per delivered order and expected net profit after returns.",
    ],
    faqs: [
      {
        q: "Why should Meesho sellers model return rate alongside per-order profit?",
        a: "Return rates directly reduce net realized profit across a batch of orders, so checking expected profit after returns prevents overestimating margins.",
      },
      {
        q: "What happens when a return occurs in the model?",
        a: "Returned orders do not generate delivered profit and incur sourcing and deduction/return friction, pulling down average per-order profit.",
      },
    ],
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
