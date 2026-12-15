import { A, H2, Note, P, UL } from "./ui";

export default function BillSplitGuide() {
  return (
    <article>
      <P>
        Split a subtotal or invoice across people with optional tax/service charges in Indian Rupees (₹).
      </P>
      <H2>Bill Split Steps</H2>
      <UL>
        <li><b>Tax / Charge Amount:</b> Subtotal × (Tax/Service % ÷ 100).</li>
        <li><b>Total Amount:</b> Subtotal + Tax/Charge Amount.</li>
        <li><b>Share per Person:</b> Total Amount ÷ Number of People.</li>
      </UL>
      <P>
        Also check our <A to="gst-calculator">GST Calculator</A> and <A to="percentage-calculator">Percentage Calculator</A>.
      </P>
      <Note>For uneven item splits, adjust the base amount per group or verify final totals.</Note>
    </article>
  );
}
