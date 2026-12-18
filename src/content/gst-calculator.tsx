import { A, H2, Note, P, Table, UL } from "./ui";

export default function GstGuide() {
  return (
    <article>
      <P>
        Use the GST Calculator above to add GST to a base amount (GST-exclusive) or extract GST from a final bill or
        MRP (GST-inclusive), with an automatic CGST and SGST breakdown in Indian Rupees (₹).
      </P>

      <H2>Inclusive vs. Exclusive GST Formulas</H2>
      <UL>
        <li><b>GST-Exclusive (Add GST):</b> GST = Base × (Rate ÷ 100); Gross Total = Base + GST.</li>
        <li><b>GST-Inclusive (Reverse GST):</b> Base = Gross Total ÷ (1 + Rate ÷ 100); GST = Gross Total − Base.</li>
        <li><b>Intra-state Supply (CGST + SGST):</b> CGST = GST ÷ 2 and SGST = GST ÷ 2.</li>
        <li><b>Inter-state Supply (IGST):</b> Full GST rate applies as a single IGST component.</li>
      </UL>

      <Table
        head={["Scenario", "Input (₹)", "Rate", "Base Price", "GST Amount", "CGST / SGST Each", "Total (₹)"]}
        rows={[
          ["Exclusive (+18%)", "₹1,000.00", "18%", "₹1,000.00", "₹180.00", "₹90.00", "₹1,180.00"],
          ["Inclusive (18%)", "₹1,180.00", "18%", "₹1,000.00", "₹180.00", "₹90.00", "₹1,180.00"],
          ["Exclusive (+5%)", "₹1,000.00", "5%", "₹1,000.00", "₹50.00", "₹25.00", "₹1,050.00"],
          ["Inclusive (12%)", "₹1,120.00", "12%", "₹1,000.00", "₹120.00", "₹60.00", "₹1,120.00"],
          ["Exclusive (+28%)", "₹1,000.00", "28%", "₹1,000.00", "₹280.00", "₹140.00", "₹1,280.00"],
        ]}
      />

      <H2>Solved B2B &amp; B2C Examples (₹)</H2>
      <UL>
        <li>
          <b>B2B Wholesale Quote (Exclusive):</b> A supplier quotes ₹25,000 + 18% GST. GST is ₹25,000 × 0.18 = ₹4,500
          (₹2,250 CGST + ₹2,250 SGST for intra-state), so the invoice total is ₹29,500.
        </li>
        <li>
          <b>B2C MRP Reverse GST (Inclusive):</b> A retail item sells at ₹1,499 inclusive of 18% GST. Base price is
          ₹1,499 ÷ 1.18 = ₹1,270.34, and the GST component inside the MRP is ₹228.66.
        </li>
      </UL>

      <H2>Related Tax &amp; Seller Profit Tools</H2>
      <P>
        Generate printable tax bills with our <A to="gst-invoice-builder">GST Invoice &amp; Quotation Generator</A>.
        Before calculating seller profit on <A to="flipkart-fee-calculator">Flipkart</A>,{" "}
        <A to="amazon-india-fee-calculator">Amazon India</A>, or <A to="meesho-profit-calculator">Meesho</A>, separate
        tax from net selling price and verify unit economics using our{" "}
        <A to="profit-margin-calculator">Profit Margin Calculator</A> and{" "}
        <A to="landing-cost-break-even-calculator">Landing Cost &amp; Break-Even Calculator</A>.
      </P>

      <Note>Estimates for general information only; confirm current HSN/SAC rates and invoice rules with a Chartered Accountant.</Note>
    </article>
  );
}
