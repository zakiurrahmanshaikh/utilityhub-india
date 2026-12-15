import { A, H2, Note, P, UL } from "./ui";

export default function AgeGuide() {
  return (
    <article>
      <P>
        Calculate exact age in years, months, and days—along with total days lived—from any date of birth as of today
        or a custom reference date.
      </P>
      <H2>How Exact Age Is Computed</H2>
      <UL>
        <li>Compares calendar year, month, and day between Date of Birth and As-Of Date.</li>
        <li>Borrows days from the prior month when the target day is earlier than the birth day.</li>
      </UL>
      <P>
        Explore other daily utilities including our <A to="upi-qr-code-generator">UPI &amp; QR Code Generator</A>,{" "}
        <A to="jpeg-image-resizer">JPEG &amp; Image Resizer</A>, and{" "}
        <A to="percentage-calculator">Percentage Calculator</A>.
      </P>
      <Note>Calculated using calendar dates in your browser.</Note>
    </article>
  );
}
