import { A, H2, Note, P, Table, UL } from "./ui";

export default function LandAreaGuide() {
  return (
    <article>
      <P>
        Convert land measurements across Square Feet, Square Meters, Acres, Hectares, Decimal/Cent, and customizable Bigha and
        Kattha values for India.
      </P>
      <H2>Standard &amp; Regional Land Units</H2>
      <UL>
        <li><b>1 Acre:</b> 43,560 sq ft (100 Decimals / Cents).</li>
        <li><b>1 Hectare:</b> ~107,639.10 sq ft (10,000 sq meters).</li>
        <li><b>Bigha &amp; Kattha:</b> Regional units—edit Sq Ft per Bigha and Kattha per Bigha to match your local survey unit.</li>
      </UL>
      <Table
        head={["Unit", "Reference Equivalent"]}
        rows={[
          ["1 Acre", "43,560 sq ft / 100 Decimals"],
          ["1 Decimal (Cent)", "435.6 sq ft"],
          ["1 Sq Meter", "~10.7639 sq ft"],
        ]}
      />
      <P>
        For general math and proportions, see our <A to="percentage-calculator">Percentage Calculator</A> and{" "}
        <A to="landing-cost-break-even-calculator">Landing Cost &amp; Break-Even Calculator</A>.
      </P>
      <Note>Always verify exact plot measurements against official revenue/land records.</Note>
    </article>
  );
}
