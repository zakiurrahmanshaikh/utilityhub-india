import { A, H2, Note, P, Table, UL } from "./ui";

export default function MeeshoProfitGuide() {
  return (
    <article>
      <P>
        Estimate Meesho per-order profit and expected net profit after returns in Indian Rupees (₹) so return-heavy
        categories do not erode your monthly cash flow.
      </P>

      <H2>Why Return Rate Matters on Meesho</H2>
      <UL>
        <li><b>Delivered Order Profit:</b> Supplier/Order Price − Product Cost − Shipping/Deductions.</li>
        <li><b>Return Loss Impact:</b> Every returned order loses sourcing/handling friction and pulls down average profit across a batch.</li>
        <li><b>Expected Profit Formula:</b> (1 − Return Rate) × Delivered Profit − Return Rate × Loss per Return.</li>
      </UL>

      <Table
        head={["Order Price", "Sourcing Cost", "Deductions", "Return Rate", "Delivered Profit", "Expected Profit / Order"]}
        rows={[
          ["₹650", "₹320", "₹75", "10%", "₹255.00", "₹190.00"],
          ["₹650", "₹320", "₹75", "12%", "₹255.00", "₹177.00"],
          ["₹650", "₹320", "₹75", "20%", "₹255.00", "₹125.00"],
        ]}
      />

      <H2>Solved Batch Example (₹)</H2>
      <UL>
        <li>
          At a ₹650 order price, ₹320 cost, and ₹75 deductions, each delivered order makes ₹255.00. In a conservative
          model where a return costs ₹395 (cost + deductions), a 12% return rate lowers expected profit to
          (0.88 × 255) − (0.12 × 395) = ₹177.00 per order.
        </li>
      </UL>

      <H2>Related Seller &amp; Pricing Tools</H2>
      <P>
        Also check <A to="flipkart-fee-calculator">Flipkart Seller Fee Calculator</A>,{" "}
        <A to="amazon-india-fee-calculator">Amazon India Fee Calculator</A>,{" "}
        <A to="profit-margin-calculator">Profit Margin Calculator</A>, and{" "}
        <A to="landing-cost-break-even-calculator">Landing Cost &amp; Break-Even Calculator</A>.
      </P>

      <Note>Illustrative estimates; adjust inputs to match your actual supplier payouts and return experience.</Note>
    </article>
  );
}
