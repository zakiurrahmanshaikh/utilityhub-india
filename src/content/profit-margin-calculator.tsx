import { A, H2, Note, P, Table, UL } from "./ui";

export default function ProfitMarginGuide() {
  return (
    <article>
      <P>
        Use the Profit Margin Calculator above to compute gross profit in ₹, gross margin %, markup %, and the target
        selling price needed to hit a specific margin across retail SKUs, wholesale lots, and marketplace listings.
      </P>

      <H2>Gross Margin vs. Markup Formulas</H2>
      <UL>
        <li><b>Gross Profit (₹):</b> Selling Price − Cost Price.</li>
        <li><b>Gross Margin %:</b> (Gross Profit ÷ Selling Price) × 100 — measures profit as a share of revenue.</li>
        <li><b>Markup %:</b> (Gross Profit ÷ Cost Price) × 100 — measures profit added on top of cost.</li>
        <li><b>Target Selling Price (₹):</b> Cost Price ÷ (1 − Target Margin % ÷ 100).</li>
      </UL>

      <Table
        head={["Cost (₹)", "Selling Price (₹)", "Gross Profit (₹)", "Gross Margin %", "Markup %"]}
        rows={[
          ["₹400", "₹500", "₹100.00", "20.00%", "25.00%"],
          ["₹500", "₹800", "₹300.00", "37.50%", "60.00%"],
          ["₹600", "₹800", "₹200.00", "25.00%", "33.33%"],
          ["₹1,000", "₹1,500", "₹500.00", "33.33%", "50.00%"],
          ["₹1,000", "₹2,000", "₹1,000.00", "50.00%", "100.00%"],
        ]}
      />

      <H2>Solved Pricing Examples (₹)</H2>
      <UL>
        <li>
          <b>Target Margin Pricing:</b> Your landed SKU cost is ₹600 and you need a 30% gross margin. Required selling
          price is ₹600 ÷ (1 − 0.30) = ₹857.14 (giving ₹257.14 gross profit).
        </li>
        <li>
          <b>Common Mistake (Markup ≠ Margin):</b> Adding a 25% markup to a ₹400 cost gives a ₹500 selling price, which
          is only a 20% gross margin (₹100 ÷ ₹500), not 25%.
        </li>
      </UL>

      <H2>Related Pricing &amp; Seller Profit Tools</H2>
      <P>
        Before setting final prices, factor in freight and duties with our{" "}
        <A to="landing-cost-break-even-calculator">Landing Cost &amp; Break-Even Calculator</A>, separate tax using the{" "}
        <A to="gst-calculator">GST Calculator</A>, track stock efficiency with{" "}
        <A to="retail-merchandise-math-calculator">Retail Math (WOS, GMROI &amp; OTB)</A>, and check marketplace
        deductions on <A to="flipkart-fee-calculator">Flipkart</A>,{" "}
        <A to="amazon-india-fee-calculator">Amazon India</A>, and <A to="meesho-profit-calculator">Meesho</A>.
      </P>

      <Note>Estimates for general pricing analysis; include logistics, returns, and taxes in final accounting.</Note>
    </article>
  );
}
