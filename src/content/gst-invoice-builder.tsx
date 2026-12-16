import { A, H2, Note, P, UL } from "./ui";

export default function GstInvoiceGuide() {
  return (
    <article>
      <P>
        Create a clean GST invoice or quotation preview in Indian Rupees (₹) with CGST/SGST or IGST calculation and print
        or save as PDF from your browser.
      </P>
      <H2>How Tax Split Works</H2>
      <UL>
        <li><b>CGST + SGST:</b> Splits the GST rate equally for intra-state supply.</li>
        <li><b>IGST:</b> Applies the full GST percentage for inter-state supply.</li>
      </UL>
      <P>
        Pair with our <A to="gst-calculator">GST Calculator</A> and <A to="profit-margin-calculator">Profit Margin Calculator</A>.
      </P>
      <Note>Preview tool for general billing estimates; verify statutory invoice compliance with your CA.</Note>
    </article>
  );
}
