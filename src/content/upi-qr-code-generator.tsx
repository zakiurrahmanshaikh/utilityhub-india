import { A, H2, Note, P, UL } from "./ui";

export default function UpiQrGuide() {
  return (
    <article>
      <P>
        Create QR codes directly in your browser for UPI payments, store/product links, Wi-Fi access, or notes without
        uploading sensitive details to a remote server.
      </P>
      <H2>Common Use Cases for Small Shops &amp; Sellers</H2>
      <UL>
        <li><b>Counter &amp; Invoice Payments:</b> Pre-fill your UPI ID, business name, and exact rupee amount for invoices or counter billing.</li>
        <li><b>Catalog &amp; Store Links:</b> Point customers to your storefront or calculator pages.</li>
        <li><b>Guest Wi-Fi:</b> Share network SSID and password cleanly without typing mistakes.</li>
      </UL>
      <P>
        Pair payment and pricing checks with our <A to="gst-calculator">GST Calculator</A>,{" "}
        <A to="flipkart-fee-calculator">Flipkart Seller Fee Calculator</A>, and{" "}
        <A to="amazon-india-fee-calculator">Amazon India Fee Calculator</A>.
      </P>
      <Note>Always test scanning a generated UPI QR code with your payment app before printing or sharing.</Note>
    </article>
  );
}
