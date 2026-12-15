import { A, H2, Note, P, UL } from "./ui";

export default function PercentageGuide() {
  return (
    <article>
      <P>
        Quickly compute a percentage of a number, find what percentage one value is of another, or calculate percentage
        increase and decrease.
      </P>
      <H2>Core Percentage Formulas</H2>
      <UL>
        <li><b>A% of B:</b> (A × B) ÷ 100.</li>
        <li><b>A as a % of B:</b> (A ÷ B) × 100.</li>
        <li><b>Percentage Change from A to B:</b> ((B − A) ÷ |A|) × 100.</li>
      </UL>
      <P>
        For specialized business and tax math, see our <A to="gst-calculator">GST Calculator</A>,{" "}
        <A to="profit-margin-calculator">Profit Margin Calculator</A>, and{" "}
        <A to="retail-merchandise-math-calculator">Retail Math Calculator</A>.
      </P>
      <Note>Standard arithmetic calculations for everyday and business use.</Note>
    </article>
  );
}
