import { A, H2, Note, P, UL } from "./ui";

export default function UnitConverterGuide() {
  return (
    <article>
      <P>
        Convert units across length, weight/mass, volume, and temperature globally in your browser with metric, imperial,
        and US customary units.
      </P>
      <H2>Supported Measurement Groups</H2>
      <UL>
        <li><b>Length:</b> Meters, kilometers, centimeters, millimeters, miles, yards, feet, and inches.</li>
        <li><b>Weight &amp; Mass:</b> Kilograms, grams, milligrams, pounds, ounces, and metric tonnes.</li>
        <li><b>Volume &amp; Temperature:</b> Liters, milliliters, cubic meters, US gallons/quarts/pints/cups/fl oz, plus Celsius, Fahrenheit, and Kelvin.</li>
      </UL>
      <P>
        For Indian land measurements, see our <A to="land-area-converter-india">Indian Land Area Converter</A>, or compare
        pack economics with our <A to="unit-price-comparison-calculator">Unit Price &amp; Pack Comparison Calculator</A>.
      </P>
      <Note>Standard conversion factors applied locally; verify specialized scientific or survey tolerances as needed.</Note>
    </article>
  );
}
