import { A, H2, Note, P, UL } from "./ui";

export default function ImageKbCompressorGuide() {
  return (
    <article>
      <P>
        Compress photos to a target file size in kilobytes (KB) such as 20 KB, 50 KB, 100 KB, or 200 KB directly in your
        browser for exam forms, job applications, and web uploads.
      </P>
      <H2>Tips for Target-KB Compression</H2>
      <UL>
        <li><b>Pick a realistic KB target:</b> Very small KB limits on high-resolution photos may reduce sharpness.</li>
        <li><b>Cap max dimensions:</b> Lowering pixel width/height helps hit strict KB limits cleanly.</li>
      </UL>
      <P>
        Also see our <A to="image-to-pdf-converter">JPG / PNG to PDF Converter</A> and{" "}
        <A to="jpeg-image-resizer">JPEG &amp; Image Resizer</A>.
      </P>
      <Note>Processed locally in your browser; always verify final upload size on your portal.</Note>
    </article>
  );
}
