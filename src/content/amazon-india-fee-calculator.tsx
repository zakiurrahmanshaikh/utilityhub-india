import { A, H2, Note, P, Table, UL } from "./ui";

export default function AmazonFeeGuide() {
  return (
    <article>
      <P>
        Estimate Amazon India seller referral fees, closing fees, shipping charges, GST on fees, net settlement payout,
        and per-order profit in Indian Rupees (₹) before launching or discounting a SKU.
      </P>

      <H2>Key Cost Components on Amazon India</H2>
      <UL>
        <li><b>Referral Fee:</b> Percentage of the item selling price, varying by product category.</li>
        <li><b>Closing Fee:</b> Flat per-order fee tied to price band and fulfillment channel.</li>
        <li><b>Shipping / Weight Handling Fee:</b> Based on dead/volumetric weight and delivery zone (local, regional, national).</li>
        <li><b>GST on Fees:</b> Applied on seller fees (commonly 18%); check input tax credit eligibility with your CA.</li>
      </UL>

      <Table
        head={["Selling Price", "Product Cost", "Referral (12%)", "Closing + Ship", "GST on Fees (18%)", "Est. Net Profit"]}
        rows={[
          ["₹499", "₹220", "₹59.88", "₹75.00", "₹24.28", "₹119.84"],
          ["₹999", "₹450", "₹119.88", "₹90.00", "₹37.78", "₹301.34"],
          ["₹1,999", "₹950", "₹239.88", "₹90.00", "₹59.38", "₹659.74"],
        ]}
      />

      <H2>Solved Order Example (₹)</H2>
      <UL>
        <li>
          On a ₹999 order with ₹450 product cost, 12% referral (₹119.88), ₹25 closing + ₹65 shipping (₹90.00), fees
          before GST total ₹209.88. Adding 18% GST (₹37.78) brings total fees to ₹247.66, leaving a net payout of
          ₹751.34 and a net profit of ₹301.34 per order.
        </li>
      </UL>

      <H2>Compare Across Marketplaces</H2>
      <P>
        Compare unit economics with our <A to="flipkart-fee-calculator">Flipkart Seller Fee Calculator</A>,{" "}
        <A to="meesho-profit-calculator">Meesho Profit Calculator</A>,{" "}
        <A to="profit-margin-calculator">Profit Margin Calculator</A>, and <A to="gst-calculator">GST Calculator</A>.
      </P>

      <Note>Example rates only; always verify live fee slabs inside Amazon Seller Central.</Note>
    </article>
  );
}
