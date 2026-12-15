import { A, H2, Note, P, Table, UL } from "./ui";

export default function AmazonFeeGuide() {
  return (
    <article>
      <P>
        Estimate Amazon India seller referral fees, closing fees, shipping charges, GST on fees, net settlement payout,
        and per-order profit in Indian Rupees (₹).
      </P>
      <H2>Key Cost Components on Amazon India</H2>
      <UL>
        <li><b>Referral Fee:</b> Percentage of item selling price based on product category.</li>
        <li><b>Closing &amp; Shipping Fees:</b> Fulfillment/weight/zone-based charges depending on program and slab.</li>
        <li><b>GST on Fees:</b> Applied on seller fees (commonly 18%); verify input tax credit eligibility with your CA.</li>
      </UL>
      <Table
        head={["Selling Price", "Cost", "Referral (12%)", "Closing + Ship", "Est. Net Profit (18% GST on Fees)"]}
        rows={[
          ["₹999", "₹450", "₹119.88", "₹90.00", "₹251.34"],
          ["₹1,999", "₹950", "₹239.88", "₹90.00", "₹659.74"],
        ]}
      />
      <P>
        Compare with our <A to="flipkart-fee-calculator">Flipkart Seller Fee Calculator</A>,{" "}
        <A to="meesho-profit-calculator">Meesho Profit Calculator</A>, and <A to="gst-calculator">GST Calculator</A>.
      </P>
      <Note>Example rates only; always verify live slabs in Amazon Seller Central.</Note>
    </article>
  );
}
