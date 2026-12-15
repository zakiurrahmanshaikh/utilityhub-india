import { A, H2, Note, P, Table, UL } from "./ui";

export default function EmiGuide() {
  return (
    <article>
      <P>
        Use the Loan EMI Calculator above to check monthly equated installments, total interest payable, and total loan
        repayment in Indian Rupees (₹) before taking a business, home, vehicle, or personal loan.
      </P>
      <H2>EMI Formula &amp; Worked Examples</H2>
      <UL>
        <li><b>Monthly Rate (r):</b> Annual Interest Rate ÷ 12 ÷ 100.</li>
        <li><b>EMI:</b> [P × r × (1 + r)^n] ÷ [(1 + r)^n − 1], where P is loan principal and n is total months.</li>
      </UL>
      <Table
        head={["Loan Principal", "Interest (p.a.)", "Tenure", "Approx. Monthly EMI"]}
        rows={[
          ["₹5,00,000", "11.5%", "36 months", "₹16,492"],
          ["₹15,00,000", "9.5%", "60 months", "₹31,497"],
          ["₹30,00,000", "8.75%", "120 months", "₹37,544"],
        ]}
      />
      <P>
        For business cash flow and margin planning, combine EMI checks with our{" "}
        <A to="profit-margin-calculator">Profit Margin Calculator</A>, <A to="gst-calculator">GST Calculator</A>, and{" "}
        <A to="retail-merchandise-math-calculator">Retail Math Calculator</A>.
      </P>
      <Note>Illustrative loan estimates; actual bank processing fees, charges, and interest schedules vary.</Note>
    </article>
  );
}
