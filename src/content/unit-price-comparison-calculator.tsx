import { A, H2, Note, P, Table, UL } from "./ui";

export default function UnitPriceGuide() {
  return (
    <article>
      <P>
        Compare two pack sizes or wholesale/retail lots by cost per unit and cost per 100 units in Indian Rupees (₹) to
        find genuine value.
      </P>
      <H2>How Unit Price Comparison Works</H2>
      <UL>
        <li><b>Unit Price (₹):</b> Total Price ÷ Quantity (grams, ml, or units).</li>
        <li><b>Price per 100 Units (₹):</b> Unit Price × 100.</li>
        <li><b>Savings %:</b> ((Higher Unit Price − Lower Unit Price) ÷ Higher Unit Price) × 100.</li>
      </UL>
      <Table
        head={["Option", "Price", "Quantity", "Cost / 100 Units"]}
        rows={[
          ["Small Pack", "₹120", "250", "₹48.00"],
          ["Value Pack", "₹420", "1000", "₹42.00"],
        ]}
      />
      <P>
        Combine with <A to="discount-calculator">Discount Calculator</A> and{" "}
        <A to="profit-margin-calculator">Profit Margin Calculator</A> for retail pricing.
      </P>
      <Note>Ensure both options use the same quantity scale (e.g., both in grams or both in pieces).</Note>
    </article>
  );
}
