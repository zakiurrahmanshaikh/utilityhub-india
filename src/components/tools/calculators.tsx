"use client";

import CalculatorRunner from "@/components/CalculatorRunner";
import FlipkartFeeCalculator from "@/components/FlipkartFeeCalculator";
import ImageResizer from "@/components/ImageResizer";
import QrCodeGenerator from "@/components/QrCodeGenerator";

export default function Calculators({ slug, name }: { slug: string; name: string }) {
  switch (slug) {
    case "flipkart-fee-calculator":
      return <FlipkartFeeCalculator name={name} />;
    case "upi-qr-code-generator":
      return <QrCodeGenerator name={name} />;
    case "jpeg-image-resizer":
      return <ImageResizer name={name} />;
    default:
      return <CalculatorRunner slug={slug} name={name} />;
  }
}
