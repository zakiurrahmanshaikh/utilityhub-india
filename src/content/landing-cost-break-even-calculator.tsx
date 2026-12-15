import { A, H2, Note, P, Table, UL } from "./ui";

export default function LandingCostGuide() {
  return (
    <article>
      <P>
        Calculate total landed cost per unit and break-even volume in Indian Rupees (₹) for wholesale batches, imports, and
        e-commerce SKUs before committing capital.
      </P>
      <H2>Landing Cost &amp; Break-Even Formulas</H2>
      <UL>
        <li><b>Total Batch Cost (₹):</b> (Unit Sourcing Cost × Units) + Freight + Duty/Tax + Packaging/Handling.</li>
        <li><b>Landed Cost per Unit (₹):</b> Total Batch Cost ÷ Units.</li>
        <li><b>Contribution per Unit (₹):</b> Selling Price per Unit − Landed Cost per Unit.</li>
        <li><b>Break-Even Units:</b> Fixed Overhead ÷ Contribution per Unit (when contribution &gt; 0).</li>
      </UL>
      <Table
        head={["Batch Units", "Unit Cost", "Freight + Duty", "Landed / Unit", "Break-Even (₹60k Fixed @ ₹950)"]}
        rows={[
          ["500", "₹400", "₹35,000", "₹470.00", "125 units"],
          ["1,000", "₹400", "₹60,000", "₹460.00", "123 units"],
        ]}
      />
      <P>
        Follow up with our <A to="profit-margin-calculator">Profit Margin Calculator</A>,{" "}
        <A to="gst-calculator">GST Calculator</A>, and <A to="retail-merchandise-math-calculator">Retail Math Calculator</A>.
      </P>
      <Note>Estimates for commercial costing; verify customs classifications, freight bills, and tax rules.</Note>
    </article>
  );
}
