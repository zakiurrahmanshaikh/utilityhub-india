import { A, H2, Note, P, Table, UL } from "./ui";

export default function ProfitMarginGuide() {
  return (
    <article>
      <P>
        Calculate gross profit in ₹, gross margin %, markup %, and target selling prices for retail SKUs, wholesale lots,
        and marketplace products.
      </P>
      <H2>Margin vs. Markup Formulas</H2>
      <UL>
        <li><b>Gross Profit (₹):</b> Selling Price − Cost Price.</li>
        <li><b>Gross Margin %:</b> (Gross Profit ÷ Selling Price) × 100.</li>
        <li><b>Markup %:</b> (Gross Profit ÷ Cost Price) × 100.</li>
        <li><b>Target Selling Price:</b> Cost Price ÷ (1 − Target Margin % ÷ 100).</li>
      </UL>
      <Table
        head={["Cost (₹)", "Selling Price (₹)", "Gross Profit (₹)", "Gross Margin %", "Markup %"]}
        rows={[
          ["₹500", "₹800", "₹300.00", "37.50%", "60.00%"],
          ["₹1,000", "₹1,500", "₹500.00", "33.33%", "50.00%"],
          ["₹2,000", "₹2,500", "₹500.00", "20.00%", "25.00%"],
        ]}
      />
      <P>
        Once you know gross margin, check tax impact with the <A to="gst-calculator">GST Calculator</A>, stock cover with{" "}
        <A to="retail-merchandise-math-calculator">Retail Math</A>, and seller deductions on{" "}
        <A to="flipkart-fee-calculator">Flipkart</A> or <A to="amazon-india-fee-calculator">Amazon India</A>.
      </P>
      <Note>Estimates for general pricing analysis; include logistics, returns, and taxes in final accounting.</Note>
    </article>
  );
}
