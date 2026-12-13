import { A, H2, Note, P, Table, UL } from "./ui";

export default function FlipkartFeeGuide() {
  return (
    <article>
      <P>
        Use the free Flipkart seller fee calculator above to estimate commission, collection fee, fixed fee, shipping fee, GST on
        fees, net payout, profit and margin for each order, including the cost of returns. This guide explains how Flipkart fees
        typically work, walks through worked examples in rupees and lists the mistakes that make a listing look more profitable
        than it really is. The default values are editable examples, not official rates, so replace them with the figures from
        your own Seller Hub fee preview.
      </P>

      <H2>How Flipkart Seller Fees Typically Work</H2>
      <P>
        What you receive for an order is the selling price minus several deductions. Fee structures differ by category, price
        band, product size and delivery location, and they change from time to time, so treat any figure in a guide as an
        example and confirm current rates inside your seller account.
      </P>
      <UL>
        <li><b>Commission fee:</b> a percentage of the selling price, usually set by product category.</li>
        <li><b>Fixed fee:</b> a flat charge per order, often tied to a price band, which weighs more heavily on low-priced items.</li>
        <li><b>Collection fee:</b> a charge related to collecting payment, commonly a small percentage of the order value.</li>
        <li><b>Shipping fee:</b> the cost of delivery, which depends on weight, size and the delivery zone.</li>
        <li><b>Reverse shipping and returns:</b> returned orders can bring return shipping and handling charges, plus damaged stock.</li>
        <li><b>GST on fees:</b> marketplace fees typically attract GST, commonly 18%, charged on top of the fees.</li>
        <li><b>Other costs:</b> advertising, packaging, storage and any tax deducted at source also affect what you keep.</li>
      </UL>

      <H2>Flipkart Fee Calculator Formulas</H2>
      <UL>
        <li><b>Fees before GST</b> = price × (commission % + collection %) + fixed fee + shipping fee</li>
        <li><b>GST on fees</b> = fees before GST × GST rate</li>
        <li><b>Net payout</b> = selling price − fees before GST − GST on fees</li>
        <li><b>Profit per delivered order</b> = net payout − product cost</li>
        <li><b>Loss per returned order</b> = (fixed fee + shipping fee) × (1 + GST rate)</li>
        <li><b>Expected profit</b> = (1 − return rate) × delivered profit − return rate × loss per return</li>
        <li><b>Break-even return rate</b> = delivered profit ÷ (delivered profit + loss per return)</li>
      </UL>

      <H2>Flipkart Fee Calculation Examples</H2>
      <P>
        These examples use the calculator’s defaults: 8% commission, 2% collection fee, ₹10 fixed fee, ₹60 shipping, 18% GST on
        fees and a 10% return rate. Your actual rates will differ.
      </P>
      <Table
        head={["Selling price", "Product cost", "Total fees", "Net payout", "Delivered profit", "Expected profit"]}
        rows={[
          ["₹499", "₹250", "₹141.48", "₹357.52", "₹107.52", "₹88.51 (17.74%)"],
          ["₹1,000", "₹450", "₹200.60", "₹799.40", "₹349.40", "₹306.20 (30.62%)"],
          ["₹2,000", "₹900", "₹318.60", "₹1,681.40", "₹781.40", "₹695.00 (34.75%)"],
        ]}
      />
      <P>
        Take the ₹1,000 item. Fees before GST are ₹80 commission, ₹20 collection fee, ₹10 fixed fee and ₹60 shipping, which is
        ₹170. GST at 18% adds ₹30.60, so total fees are ₹200.60 and the net payout is ₹799.40. After the ₹450 product cost, profit
        on a delivered order is ₹349.40. Each returned order loses (₹10 + ₹60) × 1.18 = ₹82.60, so at a 10% return rate the
        expected profit is 0.9 × 349.40 − 0.1 × 82.60 = ₹306.20, a margin of 30.62%.
      </P>
      <P>
        The ₹499 item shows why fixed fees matter: the same ₹70 of fixed and shipping charges takes a much bigger bite, leaving a
        17.74% margin against 34.75% on the ₹2,000 item.
      </P>
      <h3 className="mt-6 text-lg font-semibold text-slate-900">How return rates change profit</h3>
      <Table
        head={["Return rate", "Expected profit per order (₹1,000 item)"]}
        rows={[["0%", "₹349.40"], ["10%", "₹306.20"], ["20%", "₹263.00"], ["30%", "₹219.80"]]}
      />
      <P>
        Every 10 points of returns costs about ₹43 per order here. For the ₹1,000 item with a ₹450 cost, the break-even selling
        price on delivered orders is about ₹604. For the ₹499 item the break-even return rate is about 56.6%, so a product with a
        thin margin can survive normal returns but not a bad batch.
      </P>

      <H2>Remove GST From the Selling Price First</H2>
      <P>
        Customer prices include GST. If you are GST-registered, the tax inside the price is owed to the government and is not
        your income. Enter the price excluding GST to see true profit, using the <A to="gst-calculator">GST Calculator</A> to
        find the base price. A GST-inclusive price of ₹1,180 at 18% has a base of ₹1,000.
      </P>

      <H2>How to Improve Your Flipkart Profit</H2>
      <UL>
        <li><b>Cut returns first.</b> Accurate photos, size charts and descriptions protect margin more cheaply than lowering your price.</li>
        <li><b>Mind the weight.</b> Lighter, right-sized packaging can reduce the shipping fee.</li>
        <li><b>Lift low prices.</b> Bundling spreads fixed fees over more value.</li>
        <li><b>Negotiate product cost.</b> Even a few rupees per unit shows up directly in margin.</li>
        <li><b>Check the category.</b> A wrong category can mean a different commission rate.</li>
      </UL>

      <H2>Common Flipkart Fee Calculation Mistakes</H2>
      <UL>
        <li><b>Using generic fee rates.</b> Commission and shipping vary by category and weight. Use your own fee preview.</li>
        <li><b>Forgetting GST on fees.</b> ₹170 of fees becomes ₹200.60 after 18% GST.</li>
        <li><b>Calculating profit on a GST-inclusive price.</b> Remove the tax portion first.</li>
        <li><b>Ignoring returns.</b> A delivered profit of ₹349.40 is not what you earn per order once returns are counted.</li>
        <li><b>Leaving out ads and packaging.</b> These small per-order costs add up.</li>
        <li><b>Overlooking tax deducted at source.</b> It reduces your cash payout even if you can claim credit later.</li>
        <li><b>Not rechecking after fee changes.</b> A margin that worked last quarter may not today.</li>
      </UL>

      <H2>Related Calculators</H2>
      <UL>
        <li><A to="amazon-india-fee-calculator">Amazon India Fee Calculator</A> to compare profit per order on Amazon.</li>
        <li><A to="meesho-profit-calculator">Meesho Profit Calculator</A> to compare profit on Meesho.</li>
        <li><A to="profit-margin-calculator">Profit Margin Calculator</A> for margin and markup from cost and price.</li>
        <li><A to="gst-calculator">GST Calculator</A> to add or remove GST from a price.</li>
        <li><A to="discount-calculator">Discount Calculator</A> to plan sale prices before checking profit.</li>
      </UL>
      <Note>
        This guide and calculator provide general information and estimates, not tax, financial or legal advice. Flipkart’s fees,
        policies and deductions change over time. Verify current figures in your seller account and consult a Chartered
        Accountant for tax matters.
      </Note>
    </article>
  );
}
