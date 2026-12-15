"use client";

import CalculatorRunner from "@/components/CalculatorRunner";
import FlipkartFeeCalculator from "@/components/FlipkartFeeCalculator";
import ImageResizer from "@/components/ImageResizer";
import ImageToPdfConverter from "@/components/ImageToPdfConverter";
import QrCodeGenerator from "@/components/QrCodeGenerator";
import SalahTimesCalculator from "@/components/SalahTimesCalculator";

export default function Calculators({ slug, name }: { slug: string; name: string }) {
  switch (slug) {
    case "flipkart-fee-calculator":
      return <FlipkartFeeCalculator name={name} />;
    case "upi-qr-code-generator":
      return <QrCodeGenerator name={name} />;
    case "jpeg-image-resizer":
      return <ImageResizer name={name} />;
    case "image-to-pdf-converter":
      return <ImageToPdfConverter name={name} />;
    case "salah-times-calculator":
      return <SalahTimesCalculator name={name} />;
    default:
      return <CalculatorRunner slug={slug} name={name} />;
  }
}
