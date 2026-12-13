import { A, H2, Note, P, Table, UL } from "./ui";

export default function RetailMathGuide() {
  return (
    <article>
      <P>
        Use the Retail Math Calculator above to evaluate Sell-Through %, Weeks of Supply (WOS), Gross Margin Return on
        Inventory (GMROI), and Open-to-Buy (OTB) replenishment budgets in Indian Rupees (₹) for store and marketplace
        assortments.
      </P>
      <H2>Core Retail Merchandise Planning Formulas</H2>
      <UL>
        <li><b>Sell-Through %:</b> (Units Sold ÷ (Units Sold + Closing Stock Units)) × 100.</li>
        <li><b>Weeks of Supply (WOS):</b> Closing Stock Units ÷ Average Weekly Sales Units.</li>
        <li><b>GMROI:</b> Gross Margin (₹) ÷ Average Inventory Cost (₹) — measures gross margin return per rupee tied up in stock.</li>
        <li><b>Open-to-Buy (OTB):</b> Planned Sales + Planned Markdowns + Target Ending Stock − (On-Hand Stock + On-Order Stock).</li>
      </UL>
      <Table
        head={["Metric", "Formula", "Practical Planning Use"]}
        rows={[
          ["Sell-Through %", "Sold ÷ (Sold + Closing)", "Spot fast movers vs. slow-moving stock"],
          ["Weeks of Supply", "Closing ÷ Weekly Sales", "Avoid stockouts or over-heavy cover"],
          ["GMROI", "Gross Margin ₹ ÷ Avg Stock ₹", "Compare SKU/category capital efficiency"],
          ["Open-to-Buy", "Sales + Markdown + EOP − Commit", "Control fresh purchase commitments"],
        ]}
      />
      <P>
        Pair retail math with our <A to="profit-margin-calculator">Profit Margin Calculator</A>,{" "}
        <A to="gst-calculator">GST Calculator</A>, and marketplace fee tools (<A to="flipkart-fee-calculator">Flipkart</A>,{" "}
        <A to="amazon-india-fee-calculator">Amazon India</A>, <A to="meesho-profit-calculator">Meesho</A>).
      </P>
      <Note>Planning estimates for merchandise budgeting; adapt assumptions to your accounting calendar and category rules.</Note>
    </article>
  );
}
