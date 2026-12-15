import { A, H2, Note, P, Table, UL } from "./ui";

export default function MeeshoProfitGuide() {
  return (
    <article>
      <P>
        Estimate Meesho per-order profit and expected net profit after returns in Indian Rupees (₹) so return-heavy SKUs
        do not surprise your cash flow.
      </P>
      <H2>Why Return Rate Matters on Meesho</H2>
      <UL>
        <li>Delivered orders contribute positive margin after sourcing and deductions.</li>
        <li>Returned orders erode profit across a batch—model realistic return rates before scaling ads or stock.</li>
      </UL>
      <Table
        head={["Order Price", "Sourcing Cost", "Deductions", "Return Rate", "Expected Profit / Order"]}
        rows={[
          ["₹650", "₹320", "₹75", "10%", "₹172.00"],
          ["₹650", "₹320", "₹75", "20%", "₹89.00"],
        ]}
      />
      <P>
        Also check <A to="flipkart-fee-calculator">Flipkart Seller Fee Calculator</A>,{" "}
        <A to="amazon-india-fee-calculator">Amazon India Fee Calculator</A>, and{" "}
        <A to="profit-margin-calculator">Profit Margin Calculator</A>.
      </P>
      <Note>Illustrative estimates; adjust inputs to your actual supplier payouts and return experience.</Note>
    </article>
  );
}
