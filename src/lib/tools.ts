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
    description: "Salah prayer times (Hanafi, Shafi, Ahle Hadith across cities) and Zakat calculators in Indian Rupees.",
  },
  {
    slug: "business",
    name: "Business & Retail Math Tools",
    icon: "🧾",
    description:
      "GST, profit margin, landing cost & break-even, sell-through, weeks of supply (WOS), GMROI, open-to-buy (OTB), discount, and percentage calculators.",
  },
  {
    slug: "ecommerce",
    name: "Ecommerce Tools",
    icon: "📦",
    description: "Net profit, landing cost, and fee calculators for Amazon India, Flipkart, and Meesho sellers.",
  },
  {
    slug: "daily-utility",
    name: "Daily Utility Tools",
    icon: "🧮",
    description:
      "Fast browser-based utilities including JPG to PDF converter, UPI & QR code generator, JPEG/image resizer, land area converter, unit price comparison, bill split, age calculator, and percentage math.",
  },
];

export const tools: ToolItem[] = [
  {
    slug: "word-character-counter",
    name: "Word, Character & Reading Time Counter",
    category: "daily-utility",
    description:
      "Count words, characters (with or without spaces), sentences, paragraphs, and reading time instantly in your browser for global writing and forms.",
    keywords: ["word counter", "character counter", "reading time calculator", "text length tool", "letter count"],
    popular: true,
    latest: true,
    howTo: [
      "Type or paste your text into the editor box.",
      "View live word count, character count with/without spaces, sentence/paragraph count, and reading time.",
      "Copy or clear text with one tap.",
    ],
    faqs: [
      {
        q: "Is my text stored or uploaded anywhere?",
        a: "No. Everything runs locally in your browser without sending text to external servers.",
      },
    ],
  },
  {
    slug: "unit-converter",
    name: "Universal Unit Converter (Length, Weight, Volume & Temp)",
    category: "daily-utility",
    description:
      "Convert metric, imperial, and US customary units across length, weight/mass, volume, and temperature globally in your browser.",
    keywords: ["unit converter", "length converter", "weight converter", "volume converter", "celsius to fahrenheit"],
    popular: true,
    latest: true,
    howTo: [
      "Select Length, Weight & Mass, Volume, or Temperature.",
      "Enter a numeric value and choose your starting unit.",
      "Compare converted values across all units in that category immediately.",
    ],
    faqs: [
      {
        q: "Does it support both metric and imperial/US units?",
        a: "Yes. You can convert between meters/kilometers and miles/feet/inches, kilograms/grams and pounds/ounces, liters/mL and US gallons/cups, plus °C, °F, and Kelvin.",
      },
    ],
  },
  {
    slug: "image-kb-compressor",
    name: "Image Compressor to Target KB (20KB / 50KB / 100KB / 200KB)",
    category: "daily-utility",
    description:
      "Compress photos to a target KB size (20KB, 50KB, 100KB, 200KB) locally in your browser for Indian exam, job, and government forms.",
    keywords: ["image compressor kb", "photo size reducer 100kb", "compress image to 50kb", "200kb photo compressor"],
    popular: true,
    latest: true,
    howTo: [
      "Select an image file from your device.",
      "Tap a target KB preset (20KB, 50KB, 100KB, 200KB) or enter custom KB and max pixel size.",
      "Download the compressed JPEG directly in your browser.",
    ],
    faqs: [
      {
        q: "Does my photo get uploaded to a server?",
        a: "No. Compression runs locally in your browser using HTML5 Canvas.",
      },
    ],
  },
  {
    slug: "gst-invoice-builder",
    name: "GST Invoice & Quotation Generator",
    category: "business",
    description:
      "Generate a clean GST invoice or quotation in Indian Rupees (₹) with CGST/SGST or IGST and print or save as PDF.",
    keywords: ["gst invoice generator india", "free gst bill maker", "cgst sgst invoice", "quotation maker inr"],
    popular: true,
    latest: true,
    howTo: [
      "Enter seller name, optional GSTIN, buyer name, item/service details, quantity, unit rate (₹), and GST %.",
      "Choose CGST + SGST or IGST and click Print / Save PDF.",
    ],
    faqs: [
      {
        q: "Can I switch between CGST+SGST and IGST?",
        a: "Yes. Select CGST + SGST for intra-state billing or IGST for inter-state billing.",
      },
    ],
  },
  {
    slug: "salah-times-calculator",
    name: "Salah Times Calculator (Hanafi, Shafi & Ahle Hadith)",
    category: "islamic",
    description:
      "Calculate daily Salah prayer times for Indian and custom cities with Hanafi (2x shadow), Shafi (1x shadow), and Ahle Hadith (1x shadow) Asr timings.",
    keywords: [
      "salah times calculator",
      "namaz time india",
      "hanafi asr time",
      "shafi asr time",
      "ahle hadith namaz time",
      "prayer times by city",
      "fajr dhuhr asr maghrib isha",
    ],
    popular: true,
    latest: true,
    howTo: [
      "Choose Hanafi Time, Shafi Time, or Ahle Hadith Time to switch the primary Asr calculation.",
      "Pick a city preset (Delhi, Mumbai, Hyderabad, Bengaluru, Chennai, Kolkata, Lucknow, Patna, etc.) or enter custom latitude, longitude, and date.",
      "Compare Fajr, Sunrise, Dhuhr, Asr, Maghrib, and Isha timings in 12-hour or 24-hour format.",
    ],
    faqs: [
      {
        q: "What is the difference between Hanafi, Shafi, and Ahle Hadith Asr times?",
        a: "Hanafi calculates Asr when the shadow equals twice (2x) the object length plus the noon shadow, whereas Shafi and Ahle Hadith calculate Asr at one (1x) shadow length plus the noon shadow.",
      },
      {
        q: "Why do prayer times change across different cities?",
        a: "Each city has different latitude, longitude, and solar angle relative to the sun, shifting sunrise, midday, sunset, and twilight times.",
      },
      {
        q: "Can I enter a custom city or coordinates?",
        a: "Yes. Select Custom City or edit latitude, longitude, UTC offset, and Fajr/Isha angles directly.",
      },
    ],
  },
  {
    slug: "gst-calculator",
    name: "GST Calculator",
    category: "business",
    description:
      "Calculate GST-exclusive base price, GST-inclusive total, CGST & SGST split, and reverse GST in Indian Rupees (₹).",
    keywords: ["gst calculator india", "cgst sgst calculator", "inclusive exclusive gst", "reverse gst", "gst tax"],
    popular: true,
    latest: false,
    howTo: [
      "Choose whether your entered amount is GST-exclusive (add GST) or GST-inclusive (extract GST).",
      "Enter the price in rupees (₹) and select a common Indian GST slab (5%, 12%, 18%, 28%) or enter a custom rate.",
      "Review the base amount, total GST, and equal CGST + SGST split.",
    ],
    faqs: [
      {
        q: "How does inclusive vs. exclusive GST calculation work?",
        a: "For exclusive GST, GST = Base × (Rate / 100) and Total = Base + GST. For inclusive GST (reverse GST), Base = Total / (1 + Rate / 100) and GST = Total − Base.",
      },
      {
        q: "How are CGST and SGST calculated for intra-state sales?",
        a: "For intra-state supplies in India, the total GST rate is split equally into half CGST and half SGST. For inter-state supplies, the full rate is charged as IGST.",
      },
      {
        q: "How do I extract GST from a GST-inclusive MRP or final bill?",
        a: "Divide the final inclusive price by (1 + GST Rate / 100) to get the base price, then subtract the base price from the total. For example, at 18% GST on ₹1,180, Base = ₹1,180 ÷ 1.18 = ₹1,000 and GST = ₹180.",
      },
      {
        q: "Does this GST calculator store my invoice amounts or tax figures?",
        a: "No. All GST calculations run locally in your browser without sending your business data to any server.",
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
    latest: false,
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
      {
        q: "Are business stock and customer receivables included in Zakat?",
        a: "Trading inventory and collectible receivables are generally included in Zakatable assets, while personal fixed assets like your home or shop fixtures are excluded.",
      },
      {
        q: "Should I use the gold or silver Nisab threshold?",
        a: "Both thresholds are used in Fiqh depending on school and household circumstances, so verify the current rate with a qualified scholar.",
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
    latest: false,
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
      {
        q: "Why is a 25% markup not equal to a 25% gross margin?",
        a: "Markup uses cost as the base while gross margin uses selling price. Adding 25% markup to ₹400 gives ₹500, which is ₹100 profit ÷ ₹500 = 20% gross margin.",
      },
      {
        q: "Does this calculator include GST or marketplace fees?",
        a: "Use this tool for ex-tax gross margin, then pair it with the GST Calculator and marketplace fee calculators for net payout.",
      },
    ],
  },
  {
    slug: "landing-cost-break-even-calculator",
    name: "Landing Cost & Break-Even Calculator",
    category: "business",
    description:
      "Calculate total landed unit cost (sourcing, freight, customs/duty, packaging, IGST/tax) and break-even units or selling price in ₹.",
    keywords: [
      "landing cost calculator",
      "landed cost per unit",
      "break even calculator",
      "break even units",
      "import duty landed cost",
      "wholesale pricing calculator",
    ],
    popular: true,
    latest: true,
    howTo: [
      "Enter batch units, unit sourcing cost (₹), freight & logistics (₹), customs/duty & tax (₹), and fixed overhead (₹).",
      "Enter your planned selling price per unit (₹) to see landed cost per unit, unit contribution, break-even units, and break-even revenue.",
    ],
    faqs: [
      {
        q: "How is landed cost per unit calculated?",
        a: "Landed Cost per Unit = (Unit Sourcing Cost × Units + Freight + Duty/Tax + Packaging/Handling) ÷ Units.",
      },
      {
        q: "How is break-even point in units calculated?",
        a: "Break-Even Units = Fixed Overhead ÷ (Selling Price per Unit − Variable Landed Cost per Unit), rounded up to whole units whenever contribution per unit is positive.",
      },
      {
        q: "Why include freight and duty before checking margin?",
        a: "Ignoring freight, customs, or packaging overstates SKU profit—landed cost gives your true baseline before marketplace fees or discounts.",
      },
      {
        q: "Does buying a larger batch lower my break-even units?",
        a: "Yes, when fixed freight or handling charges are spread across more units, landed cost per unit drops and contribution per unit rises.",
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
    latest: false,
    howTo: [
      "Enter opening stock units, sold units, closing stock units, average weekly sales units, and gross margin %.",
      "Enter planned sales (₹), planned markdowns (₹), ending inventory target (₹), and on-order + on-hand stock (₹) for OTB.",
      "Review Sell-Through %, Weeks of Supply (WOS), GMROI, and Open-to-Buy (OTB) budget instantly.",
    ],
    faqs: [
      {
        q: "What is a healthy WOS target?",
        a: "It depends on lead time and seasonality—fast-moving core items run leaner, while imported or seasonal lines need extra buffer for transit delays.",
      },
      {
        q: "Should I calculate OTB at cost or retail?",
        a: "Keep every input on the same valuation basis (retail/ex-VAT or cost), then apply your cost complement when converting to purchase budget.",
      },
      {
        q: "Does this calculator upload my inventory sheets?",
        a: "No—calculations run locally in your browser without storing your stock data.",
      },
    ],
  },
  {
    slug: "image-to-pdf-converter",
    name: "JPG / PNG to PDF Converter",
    category: "daily-utility",
    description:
      "Convert one or more JPG, JPEG, or PNG images into a clean PDF document locally in your browser without uploading files to a server.",
    keywords: ["jpg to pdf", "png to pdf", "image to pdf converter", "combine photos to pdf", "offline pdf maker"],
    popular: true,
    latest: true,
    howTo: [
      "Select one or more JPG, JPEG, or PNG images from your device.",
      "Choose A4 or Fit-to-Image page layout and click Generate & Download PDF.",
    ],
    faqs: [
      {
        q: "Are my images uploaded to an external server when creating the PDF?",
        a: "No. PDF generation runs locally in your browser using client-side JavaScript.",
      },
      {
        q: "Can I combine multiple photos into a single PDF?",
        a: "Yes. Select multiple images at once and each image is placed cleanly on its own PDF page in order.",
      },
    ],
  },
  {
    slug: "land-area-converter-india",
    name: "Indian Land Area Converter (Bigha, Kattha, Decimal, Sq Ft)",
    category: "daily-utility",
    description:
      "Convert land measurements across Square Feet, Square Meters, Acres, Hectares, Decimal/Cent, and editable Bigha / Kattha standards in India.",
    keywords: [
      "land area converter india",
      "bigha to square feet",
      "kattha to bigha",
      "decimal to sq ft",
      "acre to bigha",
      "property area calculator",
    ],
    popular: false,
    latest: true,
    howTo: [
      "Enter the land area value and select your input unit (Sq Ft, Sq Meter, Acre, Hectare, Decimal, Bigha, or Kattha).",
      "Adjust the Sq Ft per Bigha and Kattha per Bigha values if your state or tehsil uses a regional standard.",
      "View instant conversions across all units.",
    ],
    faqs: [
      {
        q: "Why can Bigha and Kattha sizes vary across Indian states?",
        a: "Unlike Square Feet, Square Meters, Acres, and Hectares, Bigha and Kattha vary by state and district—so the calculator lets you edit Sq Ft per Bigha and Kattha per Bigha to match local land records.",
      },
      {
        q: "How many Square Feet are in 1 Acre and 1 Decimal?",
        a: "1 Acre equals 43,560 sq ft, and 1 Decimal (cent) equals 1/100th of an acre (435.6 sq ft).",
      },
    ],
  },
  {
    slug: "unit-price-comparison-calculator",
    name: "Unit Price & Pack Comparison Calculator",
    category: "business",
    description:
      "Compare two product pack sizes or wholesale lots by price per gram, kg, ml, liter, or unit in ₹ to spot the better value.",
    keywords: [
      "unit price calculator",
      "price per kg calculator",
      "pack size comparison",
      "bulk vs retail price",
      "cost per unit",
    ],
    popular: false,
    latest: true,
    howTo: [
      "Enter Option A and Option B prices (₹) and pack/lot quantities (e.g. grams, ml, or units).",
      "See cost per unit/100 units, which option is cheaper per unit, and % savings.",
    ],
    faqs: [
      {
        q: "Why compare price per unit instead of total pack price?",
        a: "A larger pack can cost more upfront while offering a lower cost per gram, ml, or piece—or occasionally cost more per unit than smaller packs.",
      },
      {
        q: "Can I compare wholesale cartons or multi-packs?",
        a: "Yes. Enter total lot price in ₹ and total units or weight in the same unit scale for both options.",
      },
    ],
  },
  {
    slug: "invoice-bill-split-calculator",
    name: "Invoice, Tax & Bill Split Calculator",
    category: "daily-utility",
    description:
      "Split a shared bill, group order, or invoice with optional tax/service % and round-off in ₹ per person.",
    keywords: ["bill split calculator", "expense split india", "invoice share calculator", "per head cost"],
    popular: false,
    latest: true,
    howTo: [
      "Enter the base bill or order total (₹), optional tax/service charge %, and number of people.",
      "Review tax amount, total bill, and per-person share in ₹.",
    ],
    faqs: [
      {
        q: "How is tax/service percentage applied in the bill split?",
        a: "Tax/Service Amount = Base Amount × (Rate ÷ 100), and Total Bill = Base Amount + Tax/Service Amount, divided equally across participants.",
      },
      {
        q: "Can I use this for shared business samples or team lunch orders?",
        a: "Yes. Enter the subtotal in ₹, add any applicable tax or charge %, and set the headcount.",
      },
    ],
  },
  {
    slug: "upi-qr-code-generator",
    name: "UPI & QR Code Generator",
    category: "daily-utility",
    description:
      "Generate QR codes in your browser for UPI payments (upi://pay), website URLs, Wi-Fi details, or text with instant PNG download.",
    keywords: ["upi qr code generator", "qr code generator online", "payment qr code", "free qr generator", "upi link qr"],
    popular: true,
    latest: false,
    howTo: [
      "Select UPI Payment, URL, Wi-Fi, or Plain Text and fill in the required fields.",
      "Verify the generated QR payload and download as PNG directly in your browser.",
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
    latest: false,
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
    latest: false,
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
    latest: false,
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
    latest: false,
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
      {
        q: "How is net profit per order calculated?",
        a: "Net Profit = Selling Price − (Referral + Closing + Shipping Fees + GST on Fees) − Product Cost.",
      },
      {
        q: "Are Amazon India fees fixed across all categories?",
        a: "No. Referral percentages and weight/zone shipping slabs change by category and fulfillment type, so always confirm current rates in Seller Central.",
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
      {
        q: "How do I find my break-even margin against returns?",
        a: "Test different return rate percentages in the calculator until expected profit approaches ₹0; keep your actual return rate comfortably below that level.",
      },
      {
        q: "Does this calculator upload my supplier payout sheets?",
        a: "No. All profit and return calculations run locally in your browser.",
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
