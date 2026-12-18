import { A, H2, Note, P, Table, UL } from "./ui";

export default function LandingCostGuide() {
  return (
    <article>
      <P>
        Calculate total landed cost per unit and break-even volume in Indian Rupees (₹) for wholesale batches, imports,
        and e-commerce SKUs before committing purchase capital.
      </P>

      <H2>Landing Cost &amp; Break-Even Formulas</H2>
      <UL>
        <li><b>Total Batch Cost (₹):</b> (Unit Sourcing Cost × Units) + Freight + Customs/Duty/Tax + Packaging/Handling.</li>
        <li><b>Landed Cost per Unit (₹):</b> Total Batch Cost ÷ Total Batch Units.</li>
        <li><b>Contribution per Unit (₹):</b> Selling Price per Unit − Variable Landed Cost per Unit.</li>
        <li><b>Break-Even Units:</b> Fixed Overhead ÷ Contribution per Unit (rounded up to whole units).</li>
        <li><b>Break-Even Revenue (₹):</b> Break-Even Units × Selling Price per Unit.</li>
      </UL>

      <Table
        head={["Batch Units", "Unit Cost", "Freight + Duty", "Landed / Unit", "Break-Even (₹60k Fixed @ ₹950)"]}
        rows={[
          ["250", "₹400", "₹25,000", "₹500.00", "134 units"],
          ["500", "₹400", "₹35,000", "₹470.00", "125 units"],
          ["1,000", "₹400", "₹60,000", "₹460.00", "123 units"],
          ["2,000", "₹400", "₹1,00,000", "₹450.00", "120 units"],
        ]}
      />

      <H2>Solved Batch Example (₹)</H2>
      <UL>
        <li>
          You buy 500 units at ₹400 each (₹2,00,000), pay ₹25,000 freight, and ₹10,000 duty/handling. Total batch cost is
          ₹2,35,000, so landed cost is ₹470 per unit. At a ₹950 selling price, contribution is ₹480/unit; to cover
          ₹60,000 fixed overhead, break-even is ⌈60,000 ÷ 480⌉ = 125 units (₹1,18,750 revenue).
        </li>
      </UL>

      <H2>Related Costing &amp; Margin Tools</H2>
      <P>
        Follow up with our <A to="profit-margin-calculator">Profit Margin Calculator</A>,{" "}
        <A to="gst-calculator">GST Calculator</A>,{" "}
        <A to="unit-price-comparison-calculator">Unit Price &amp; Pack Comparison Calculator</A>, and{" "}
        <A to="retail-merchandise-math-calculator">Retail Math Calculator</A>.
      </P>

      <Note>Estimates for commercial costing; verify customs classifications, freight bills, and tax rules.</Note>
    </article>
  );
}
