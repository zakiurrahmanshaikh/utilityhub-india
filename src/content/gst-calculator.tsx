import { A, H2, Note, P, Table, UL } from "./ui";

export default function GstGuide() {
  return (
    <article>
      <P>
        Use the GST Calculator above to add GST to a base amount (GST-exclusive) or extract GST from a final bill/MRP
        (GST-inclusive) with equal CGST and SGST breakdown in Indian Rupees (₹).
      </P>
      <H2>Inclusive vs. Exclusive GST Formulas</H2>
      <UL>
        <li><b>GST-Exclusive (Add GST):</b> GST = Base × (Rate ÷ 100); Gross Total = Base + GST.</li>
        <li><b>GST-Inclusive (Remove GST):</b> Base = Gross Total ÷ (1 + Rate ÷ 100); GST = Gross Total − Base.</li>
        <li><b>Intra-state split:</b> CGST = GST ÷ 2 and SGST = GST ÷ 2.</li>
      </UL>
      <Table
        head={["Scenario", "Input (₹)", "Rate", "Base Price", "GST Amount", "Total (₹)"]}
        rows={[
          ["Exclusive (+18%)", "₹1,000.00", "18%", "₹1,000.00", "₹180.00", "₹1,180.00"],
          ["Inclusive (18%)", "₹1,180.00", "18%", "₹1,000.00", "₹180.00", "₹1,180.00"],
          ["Inclusive (12%)", "₹1,120.00", "12%", "₹1,000.00", "₹120.00", "₹1,120.00"],
        ]}
      />
      <P>
        Before calculating seller profit on <A to="flipkart-fee-calculator">Flipkart</A> or{" "}
        <A to="amazon-india-fee-calculator">Amazon India</A>, separate tax from net selling price and check gross margin using
        the <A to="profit-margin-calculator">Profit Margin Calculator</A>.
      </P>
      <Note>Estimates for general information only; confirm tax rates and invoice rules with a Chartered Accountant.</Note>
    </article>
  );
}
