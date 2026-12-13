import type { ComponentType } from "react";
import FlipkartFeeGuide from "./flipkart-fee-calculator";
import GstGuide from "./gst-calculator";
import RetailMathGuide from "./retail-merchandise-math-calculator";
import ZakatGuide from "./zakat-calculator";

export const guides: Record<string, ComponentType> = {
  "flipkart-fee-calculator": FlipkartFeeGuide,
  "gst-calculator": GstGuide,
  "retail-merchandise-math-calculator": RetailMathGuide,
  "zakat-calculator": ZakatGuide,
};
