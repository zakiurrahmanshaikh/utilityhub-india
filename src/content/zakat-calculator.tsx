import { A, H2, Note, P, UL } from "./ui";

export default function ZakatGuide() {
  return (
    <article>
      <P>
        Calculate annual Zakat at 2.5% on net Zakatable wealth in Indian Rupees (₹), accounting for cash, bank balances, gold,
        silver, investments, receivables, business stock, and short-term liabilities.
      </P>
      <H2>Zakat Calculation Steps</H2>
      <UL>
        <li><b>Total Zakatable Assets:</b> Cash, bank savings, gold/silver value, receivables, and trading inventory.</li>
        <li><b>Less Liabilities:</b> Immediate/short-term debts or payables due.</li>
        <li><b>Nisab Check:</b> Compare net assets against your current Nisab threshold in ₹.</li>
        <li><b>Zakat Payable (2.5%):</b> Multiply eligible net wealth by 0.025.</li>
      </UL>
      <P>
        For business inventory and retail stock valuation, see our <A to="profit-margin-calculator">Profit Margin Calculator</A> and{" "}
        <A to="gst-calculator">GST Calculator</A>.
      </P>
      <Note>For specific religious rulings or complex asset cases, consult a qualified scholar.</Note>
    </article>
  );
}
