import type { ComponentType } from "react";
import AgeGuide from "./age-calculator";
import AmazonFeeGuide from "./amazon-india-fee-calculator";
import DiscountGuide from "./discount-calculator";
import EmiGuide from "./emi-calculator";
import FlipkartFeeGuide from "./flipkart-fee-calculator";
import GstGuide from "./gst-calculator";
import ImageResizerGuide from "./jpeg-image-resizer";
import MeeshoProfitGuide from "./meesho-profit-calculator";
import PercentageGuide from "./percentage-calculator";
import ProfitMarginGuide from "./profit-margin-calculator";
import RetailMathGuide from "./retail-merchandise-math-calculator";
import UpiQrGuide from "./upi-qr-code-generator";
import ZakatGuide from "./zakat-calculator";

export const guides: Record<string, ComponentType> = {
  "age-calculator": AgeGuide,
  "amazon-india-fee-calculator": AmazonFeeGuide,
  "discount-calculator": DiscountGuide,
  "emi-calculator": EmiGuide,
  "flipkart-fee-calculator": FlipkartFeeGuide,
  "gst-calculator": GstGuide,
  "jpeg-image-resizer": ImageResizerGuide,
  "meesho-profit-calculator": MeeshoProfitGuide,
  "percentage-calculator": PercentageGuide,
  "profit-margin-calculator": ProfitMarginGuide,
  "retail-merchandise-math-calculator": RetailMathGuide,
  "upi-qr-code-generator": UpiQrGuide,
  "zakat-calculator": ZakatGuide,
};
