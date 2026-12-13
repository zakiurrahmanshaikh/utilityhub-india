"use client";

import CalculatorRunner from "@/components/CalculatorRunner";
import FlipkartFeeCalculator from "@/components/FlipkartFeeCalculator";

export default function Calculators({ slug, name }: { slug: string; name: string }) {
  switch (slug) {
    case "flipkart-fee-calculator":
      return <FlipkartFeeCalculator name={name} />;
    default:
      return <CalculatorRunner slug={slug} name={name} />;
  }
}
