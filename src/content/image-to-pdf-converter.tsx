import { A, H2, Note, P, UL } from "./ui";

export default function ImageToPdfGuide() {
  return (
    <article>
      <P>
        Turn JPG, JPEG, and PNG images into a downloadable PDF directly in your browser without uploading documents to a
        remote server.
      </P>
      <H2>Helpful Tips for Clean PDF Exports</H2>
      <UL>
        <li><b>Select images in page order:</b> Choose your files in the sequence you want them to appear in the PDF.</li>
        <li><b>Choose A4 or Fit-to-Image:</b> Use A4 for standard document pages or Fit-to-Image to match exact photo dimensions.</li>
      </UL>
      <P>
        Need to resize dimensions or compress photos first? Use our <A to="jpeg-image-resizer">JPEG &amp; Image Resizer</A> or{" "}
        <A to="upi-qr-code-generator">UPI &amp; QR Code Generator</A>.
      </P>
      <Note>Runs client-side in your browser; check file size and page requirements on your submission portal.</Note>
    </article>
  );
}
