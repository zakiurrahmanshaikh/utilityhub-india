import type { ComponentType } from "react";
import AgeGuide from "./age-calculator";
import AmazonFeeGuide from "./amazon-india-fee-calculator";
import DiscountGuide from "./discount-calculator";
import FlipkartFeeGuide from "./flipkart-fee-calculator";
import GstGuide from "./gst-calculator";
import ImageResizerGuide from "./jpeg-image-resizer";
import ImageToPdfGuide from "./image-to-pdf-converter";
import BillSplitGuide from "./invoice-bill-split-calculator";
import LandAreaGuide from "./land-area-converter-india";
import LandingCostGuide from "./landing-cost-break-even-calculator";
import MeeshoProfitGuide from "./meesho-profit-calculator";
import PercentageGuide from "./percentage-calculator";
import ProfitMarginGuide from "./profit-margin-calculator";
import RetailMathGuide from "./retail-merchandise-math-calculator";
import UnitPriceGuide from "./unit-price-comparison-calculator";
import UpiQrGuide from "./upi-qr-code-generator";
import SalahTimesGuide from "./salah-times-calculator";
import UnitConverterGuide from "./unit-converter";
import WordCharacterCounterGuide from "./word-character-counter";
import ZakatGuide from "./zakat-calculator";

import GstInvoiceGuide from "./gst-invoice-builder";
import ImageKbCompressorGuide from "./image-kb-compressor";

export const guides: Record<string, ComponentType> = {
  "age-calculator": AgeGuide,
  "amazon-india-fee-calculator": AmazonFeeGuide,
  "discount-calculator": DiscountGuide,
  "flipkart-fee-calculator": FlipkartFeeGuide,
  "gst-calculator": GstGuide,
  "image-to-pdf-converter": ImageToPdfGuide,
  "invoice-bill-split-calculator": BillSplitGuide,
  "jpeg-image-resizer": ImageResizerGuide,
  "land-area-converter-india": LandAreaGuide,
  "landing-cost-break-even-calculator": LandingCostGuide,
  "meesho-profit-calculator": MeeshoProfitGuide,
  "percentage-calculator": PercentageGuide,
  "profit-margin-calculator": ProfitMarginGuide,
  "retail-merchandise-math-calculator": RetailMathGuide,
  "unit-price-comparison-calculator": UnitPriceGuide,
  "upi-qr-code-generator": UpiQrGuide,
  "salah-times-calculator": SalahTimesGuide,
    "gst-invoice-builder": GstInvoiceGuide,
  "image-kb-compressor": ImageKbCompressorGuide,
  "unit-converter": UnitConverterGuide,
  "word-character-counter": WordCharacterCounterGuide,
  "zakat-calculator": ZakatGuide,
};
