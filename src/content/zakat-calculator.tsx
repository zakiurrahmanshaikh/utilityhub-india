import { A, H2, Note, P, Table, UL } from "./ui";

export default function ZakatGuide() {
  return (
    <article>
      <P>
        Calculate annual Zakat at 2.5% on net Zakatable wealth in Indian Rupees (₹), accounting for cash, bank
        balances, gold, silver, investments, receivables, business stock, and short-term liabilities.
      </P>
      <H2>Zakat Calculation Steps</H2>
      <UL>
        <li><b>Total Zakatable Assets:</b> Cash, bank savings, gold/silver value, receivables, and trading inventory.</li>
        <li><b>Less Liabilities:</b> Immediate/short-term debts or payables due.</li>
        <li><b>Nisab Check:</b> Compare net assets against your current Nisab threshold in ₹.</li>
        <li><b>Zakat Payable (2.5%):</b> Multiply eligible net wealth by 0.025 once net assets meet or exceed Nisab for one lunar year (Hawl).</li>
      </UL>
      <Table
        head={["Component", "Treatment", "Planning Tip"]}
        rows={[
          ["Cash & Bank Savings", "Include full balance", "Use closing balance on your Zakat date"],
          ["Gold, Silver & Investments", "Include market value", "Match valuation basis across holdings"],
          ["Business Stock & Receivables", "Include tradable stock & collectible dues", "Exclude illiquid fixed assets like shop/machinery"],
          ["Short-Term Debts", "Deduct due liabilities", "Keep obligations aligned with your payout cycle"],
        ]}
      />
      <H2>Solved Example (₹)</H2>
      <UL>
        <li>
          Suppose cash and bank savings are ₹2,00,000, gold/investments are ₹1,50,000, business stock/receivables are
          ₹1,25,000 (total ₹4,75,000), and short-term debts are ₹50,000. Net Zakatable wealth is ₹4,25,000; if that
          meets Nisab, Zakat payable is ₹4,25,000 × 0.025 = ₹10,625.
        </li>
      </UL>
      <H2>Gold vs. Silver Nisab &amp; Hawl</H2>
      <P>
        Nisab thresholds follow local market rates for gold or silver, and scholars differ on which standard to apply
        for lower-income households—update the Nisab field above before checking eligibility. For daily prayer
        timings, see our <A to="salah-times-calculator">Salah Times Calculator</A>; for inventory and tax checks, see our{" "}
        <A to="profit-margin-calculator">Profit Margin Calculator</A> and <A to="gst-calculator">GST Calculator</A>.
      </P>
      <Note>For specific religious rulings or complex asset cases, consult a qualified scholar.</Note>
    </article>
  );
}
