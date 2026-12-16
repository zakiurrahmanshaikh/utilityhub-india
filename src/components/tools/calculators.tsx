"use client";

import CalculatorRunner from "@/components/CalculatorRunner";
import FlipkartFeeCalculator from "@/components/FlipkartFeeCalculator";
import GstInvoiceBuilder from "@/components/GstInvoiceBuilder";
import ImageKbCompressor from "@/components/ImageKbCompressor";
import ImageResizer from "@/components/ImageResizer";
import ImageToPdfConverter from "@/components/ImageToPdfConverter";
import QrCodeGenerator from "@/components/QrCodeGenerator";
import SalahTimesCalculator from "@/components/SalahTimesCalculator";
import UniversalUnitConverter from "@/components/UniversalUnitConverter";
import WordCharacterCounter from "@/components/WordCharacterCounter";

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
    case "image-kb-compressor":
      return <ImageKbCompressor name={name} />;
    case "gst-invoice-builder":
      return <GstInvoiceBuilder name={name} />;
    case "word-character-counter":
      return <WordCharacterCounter name={name} />;
    case "unit-converter":
      return <UniversalUnitConverter name={name} />;
    default:
      return <CalculatorRunner slug={slug} name={name} />;
  }
}
