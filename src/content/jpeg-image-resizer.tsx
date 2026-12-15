import { A, H2, Note, P, Table, UL } from "./ui";

export default function ImageResizerGuide() {
  return (
    <article>
      <P>
        Resize and compress JPEG or WebP images locally in your browser so product photos, forms, and thumbnails load fast
        without uploading files to external servers.
      </P>
      <H2>Practical Resizing Tips</H2>
      <UL>
        <li><b>Match target dimensions first:</b> Scaling oversized camera images down to actual display/listing dimensions cuts file size cleanly.</li>
        <li><b>Tune quality gradually:</b> Adjust quality between 70% and 88% to balance sharpness and file size.</li>
      </UL>
      <Table
        head={["Use Case", "Typical Target Size", "Notes"]}
        rows={[
          ["Marketplace Product Image", "1200 × 1200 px", "Clean background & sharp details"],
          ["Web Article / Banner", "1200 × 630 px", "Fast mobile load times"],
          ["Form / Profile Upload", "600 × 600 px", "Check portal size & format rules"],
        ]}
      />
      <P>
        Managing marketplace listings? Check per-order economics with our{" "}
        <A to="amazon-india-fee-calculator">Amazon India Fee Calculator</A>,{" "}
        <A to="flipkart-fee-calculator">Flipkart Seller Fee Calculator</A>, and{" "}
        <A to="meesho-profit-calculator">Meesho Profit Calculator</A>.
      </P>
      <Note>Processed locally in your browser; verify exact upload rules on your target portal.</Note>
    </article>
  );
}
