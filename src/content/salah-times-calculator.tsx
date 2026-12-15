import { A, H2, Note, P, Table, UL } from "./ui";

export default function SalahTimesGuide() {
  return (
    <article>
      <P>
        Check daily Salah (prayer) times across major Indian cities or custom coordinates, with side-by-side{" "}
        <b>Hanafi</b>, <b>Shafi</b>, and <b>Ahle Hadith</b> Asr timings based on shadow length and solar position.
      </P>

      <H2>Hanafi vs. Shafi &amp; Ahle Hadith Asr Timing</H2>
      <UL>
        <li>
          <b>Hanafi Time (Asr):</b> Begins when an object&apos;s shadow reaches <b>twice (2×)</b> its length (plus the
          noon shadow at Zawal).
        </li>
        <li>
          <b>Shafi Time (Asr):</b> Begins when an object&apos;s shadow reaches <b>once (1×)</b> its length (plus the
          noon shadow at Zawal).
        </li>
        <li>
          <b>Ahle Hadith Time (Asr):</b> Also uses the <b>1× shadow</b> convention after Zawal, matching the Shafi
          astronomical shadow threshold.
        </li>
      </UL>

      <Table
        head={["Fiqh / School", "Asr Shadow Rule", "Fajr / Dhuhr / Maghrib / Isha"]}
        rows={[
          ["Hanafi", "2× shadow + noon shadow", "Astronomical dawn, noon, sunset & night"],
          ["Shafi", "1× shadow + noon shadow", "Astronomical dawn, noon, sunset & night"],
          ["Ahle Hadith", "1× shadow + noon shadow", "Astronomical dawn, noon, sunset & night"],
        ]}
      />

      <P>
        For annual wealth calculation in Indian Rupees, also see our{" "}
        <A to="zakat-calculator">Zakat Calculator</A>.
      </P>
      <Note>
        Astronomical times vary by city latitude, longitude, and date; always confirm local mosque Jamaat/Iqamah times.
      </Note>
    </article>
  );
}
