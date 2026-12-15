import { A, H2, Note, P, Table, UL } from "./ui";

export default function DiscountGuide() {
  return (
    <article>
      <P>
        Calculate discounted selling prices, rupee savings, and stacked or extra coupon discounts from MRP in Indian
        Rupees (₹).
      </P>
      <H2>Single vs. Stacked Discounts</H2>
      <UL>
        <li><b>Single Discount:</b> Final Price = MRP × (1 − Discount % ÷ 100).</li>
        <li><b>Stacked Discounts:</b> Apply the second discount on the reduced price after the first discount.</li>
      </UL>
      <Table
        head={["MRP", "Discount 1", "Extra Discount", "Final Price", "Total Saved"]}
        rows={[
          ["₹1,999", "20%", "0%", "₹1,599.20", "₹399.80"],
          ["₹1,999", "20%", "10%", "₹1,439.28", "₹559.72"],
        ]}
      />
      <P>
        Check resulting unit margins with our <A to="profit-margin-calculator">Profit Margin Calculator</A> and{" "}
        <A to="gst-calculator">GST Calculator</A>.
      </P>
      <Note>Estimates for general retail and shopping calculations.</Note>
    </article>
  );
}
