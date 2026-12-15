"use client";

import { useMemo, useState } from "react";

interface CityPreset {
  id: string;
  label: string;
  region: string;
  lat: number;
  lng: number;
  tzOffset: number;
}

const CITY_PRESETS: CityPreset[] = [
  { id: "delhi", label: "Delhi / NCR", region: "Delhi, India", lat: 28.6139, lng: 77.209, tzOffset: 5.5 },
  { id: "mumbai", label: "Mumbai", region: "Maharashtra, India", lat: 19.076, lng: 72.8777, tzOffset: 5.5 },
  { id: "hyderabad", label: "Hyderabad", region: "Telangana, India", lat: 17.385, lng: 78.4867, tzOffset: 5.5 },
  { id: "bengaluru", label: "Bengaluru", region: "Karnataka, India", lat: 12.9716, lng: 77.5946, tzOffset: 5.5 },
  { id: "chennai", label: "Chennai", region: "Tamil Nadu, India", lat: 13.0827, lng: 80.2707, tzOffset: 5.5 },
  { id: "kolkata", label: "Kolkata", region: "West Bengal, India", lat: 22.5726, lng: 88.3639, tzOffset: 5.5 },
  { id: "lucknow", label: "Lucknow", region: "Uttar Pradesh, India", lat: 26.8467, lng: 80.9462, tzOffset: 5.5 },
  { id: "kanpur", label: "Kanpur", region: "Uttar Pradesh, India", lat: 26.4499, lng: 80.3319, tzOffset: 5.5 },
  { id: "varanasi", label: "Varanasi", region: "Uttar Pradesh, India", lat: 25.3176, lng: 82.9739, tzOffset: 5.5 },
  { id: "patna", label: "Patna", region: "Bihar, India", lat: 25.5941, lng: 85.1376, tzOffset: 5.5 },
  { id: "darbhanga", label: "Darbhanga", region: "Bihar, India", lat: 26.1542, lng: 85.8918, tzOffset: 5.5 },
  { id: "ranchi", label: "Ranchi", region: "Jharkhand, India", lat: 23.3441, lng: 85.3096, tzOffset: 5.5 },
  { id: "ahmedabad", label: "Ahmedabad", region: "Gujarat, India", lat: 23.0225, lng: 72.5714, tzOffset: 5.5 },
  { id: "surat", label: "Surat", region: "Gujarat, India", lat: 21.1702, lng: 72.8311, tzOffset: 5.5 },
  { id: "pune", label: "Pune", region: "Maharashtra, India", lat: 18.5204, lng: 73.8567, tzOffset: 5.5 },
  { id: "nagpur", label: "Nagpur", region: "Maharashtra, India", lat: 21.1458, lng: 79.0882, tzOffset: 5.5 },
  { id: "jaipur", label: "Jaipur", region: "Rajasthan, India", lat: 26.9124, lng: 75.7873, tzOffset: 5.5 },
  { id: "bhopal", label: "Bhopal", region: "Madhya Pradesh, India", lat: 23.2599, lng: 77.4126, tzOffset: 5.5 },
  { id: "indore", label: "Indore", region: "Madhya Pradesh, India", lat: 22.7196, lng: 75.8577, tzOffset: 5.5 },
  { id: "srinagar", label: "Srinagar", region: "Jammu & Kashmir, India", lat: 34.0837, lng: 74.7973, tzOffset: 5.5 },
  { id: "guwahati", label: "Guwahati", region: "Assam, India", lat: 26.1445, lng: 91.7362, tzOffset: 5.5 },
  { id: "kochi", label: "Kochi", region: "Kerala, India", lat: 9.9312, lng: 76.2673, tzOffset: 5.5 },
  { id: "kozhikode", label: "Kozhikode (Calicut)", region: "Kerala, India", lat: 11.2588, lng: 75.7804, tzOffset: 5.5 },
  { id: "sharjah", label: "Sharjah", region: "UAE", lat: 25.3463, lng: 55.4209, tzOffset: 4.0 },
  { id: "dubai", label: "Dubai", region: "UAE", lat: 25.2048, lng: 55.2708, tzOffset: 4.0 },
  { id: "riyadh", label: "Riyadh", region: "Saudi Arabia", lat: 24.7136, lng: 46.6753, tzOffset: 3.0 },
  { id: "makkah", label: "Makkah", region: "Saudi Arabia", lat: 21.3891, lng: 39.8579, tzOffset: 3.0 },
  { id: "doha", label: "Doha", region: "Qatar", lat: 25.2854, lng: 51.531, tzOffset: 3.0 },
  { id: "custom", label: "Custom City / Coordinates", region: "Custom", lat: 28.6139, lng: 77.209, tzOffset: 5.5 },
];

type FiqhMode = "hanafi" | "shafi" | "ahle-hadith";

const deg2rad = (d: number) => (d * Math.PI) / 180;
const rad2deg = (r: number) => (r * 180) / Math.PI;
const fixHour = (h: number) => {
  const x = h % 24;
  return x < 0 ? x + 24 : x;
};

function getJulianDate(dateStr: string): number {
  const parts = dateStr.split("-").map((n) => parseInt(n, 10));
  let year = parts[0] || 2026;
  let month = parts[1] || 12;
  const day = parts[2] || 15;
  if (month <= 2) {
    year -= 1;
    month += 12;
  }
  const A = Math.floor(year / 100);
  const B = 2 - A + Math.floor(A / 4);
  return Math.floor(365.25 * (year + 4716)) + Math.floor(30.6001 * (month + 1)) + day + B - 1524.5;
}

function sunPosition(jd: number, hourOffset: number) {
  const d = jd + hourOffset / 24 - 2451545.0;
  const g = deg2rad(357.529 + 0.98560028 * d);
  const q = 280.459 + 0.98564736 * d;
  const L = deg2rad(q + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g));
  const e = deg2rad(23.439 - 0.00000036 * d);
  const RA = rad2deg(Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L))) / 15;
  const decl = rad2deg(Math.asin(Math.sin(e) * Math.sin(L)));
  const eqTime = fixHour(q / 15) - fixHour(RA);
  const normalizedEq = eqTime > 12 ? eqTime - 24 : eqTime < -12 ? eqTime + 24 : eqTime;
  return { decl, eqTime: normalizedEq };
}

function hourAngleForAngle(latDeg: number, declDeg: number, angleDeg: number): number | null {
  const lat = deg2rad(latDeg);
  const decl = deg2rad(declDeg);
  const cosVal =
    (-Math.sin(deg2rad(angleDeg)) - Math.sin(lat) * Math.sin(decl)) /
    (Math.cos(lat) * Math.cos(decl));
  if (cosVal < -1 || cosVal > 1) return null;
  return rad2deg(Math.acos(cosVal)) / 15;
}

function hourAngleForAsr(latDeg: number, declDeg: number, shadowFactor: number): number | null {
  const lat = deg2rad(latDeg);
  const decl = deg2rad(declDeg);
  const zenithAngle = rad2deg(Math.atan(1 / (shadowFactor + Math.tan(Math.abs(lat - decl)))));
  const cosVal =
    (Math.cos(deg2rad(zenithAngle)) - Math.sin(lat) * Math.sin(decl)) /
    (Math.cos(lat) * Math.cos(decl));
  if (cosVal < -1 || cosVal > 1) return null;
  return rad2deg(Math.acos(cosVal)) / 15;
}

function formatTime(hoursFloat: number | null, use24h: boolean): string {
  if (hoursFloat === null || Number.isNaN(hoursFloat)) return "—";
  const wrapped = fixHour(hoursFloat);
  let totalMinutes = Math.round(wrapped * 60);
  if (totalMinutes >= 24 * 60) totalMinutes -= 24 * 60;
  const h24 = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  const mm = String(m).padStart(2, "0");

  if (use24h) {
    return `${String(h24).padStart(2, "0")}:${mm}`;
  }
  const period = h24 >= 12 ? "PM" : "AM";
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${mm} ${period}`;
}

export default function SalahTimesCalculator({ name }: { name: string }) {
  const [cityId, setCityId] = useState("delhi");
  const [customCityName, setCustomCityName] = useState("Custom City");
  const [latStr, setLatStr] = useState("28.6139");
  const [lngStr, setLngStr] = useState("77.209");
  const [tzStr, setTzStr] = useState("5.5");
  const [fajrAngleStr, setFajrAngleStr] = useState("18");
  const [ishaAngleStr, setIshaAngleStr] = useState("17");
  const [dateStr, setDateStr] = useState(() => new Date().toISOString().slice(0, 10));
  const [activeFiqh, setActiveFiqh] = useState<FiqhMode>("hanafi");
  const [use24h, setUse24h] = useState(false);

  const applyCityChange = (id: string) => {
    setCityId(id);
    const found = CITY_PRESETS.find((c) => c.id === id);
    if (found && id !== "custom") {
      setLatStr(String(found.lat));
      setLngStr(String(found.lng));
      setTzStr(String(found.tzOffset));
    }
  };

  const computed = useMemo(() => {
    const lat = parseFloat(latStr);
    const lng = parseFloat(lngStr);
    const tz = parseFloat(tzStr);
    const fajrAng = Math.max(5, Math.min(25, parseFloat(fajrAngleStr) || 18));
    const ishaAng = Math.max(5, Math.min(25, parseFloat(ishaAngleStr) || 17));

    const validCoords =
      Number.isFinite(lat) &&
      Number.isFinite(lng) &&
      Number.isFinite(tz) &&
      lat >= -90 &&
      lat <= 90 &&
      lng >= -180 &&
      lng <= 180;

    if (!validCoords) {
      return { valid: false as const };
    }

    const jd = getJulianDate(dateStr);
    const solarOffset = -lng / 15;
    const { decl, eqTime } = sunPosition(jd, solarOffset);

    const dhuhrLocal = 12 + tz - lng / 15 - eqTime;

    const haFajr = hourAngleForAngle(lat, decl, fajrAng);
    const haSunrise = hourAngleForAngle(lat, decl, 0.833);
    const haAsrShafi = hourAngleForAsr(lat, decl, 1);
    const haAsrHanafi = hourAngleForAsr(lat, decl, 2);
    const haSunset = hourAngleForAngle(lat, decl, 0.833);
    const haIsha = hourAngleForAngle(lat, decl, ishaAng);

    const fajr = haFajr !== null ? dhuhrLocal - haFajr : null;
    const sunrise = haSunrise !== null ? dhuhrLocal - haSunrise : null;
    const dhuhr = dhuhrLocal + 0.033;
    const asrShafi = haAsrShafi !== null ? dhuhrLocal + haAsrShafi : null;
    const asrHanafi = haAsrHanafi !== null ? dhuhrLocal + haAsrHanafi : null;
    const maghrib = haSunset !== null ? dhuhrLocal + haSunset + 0.033 : null;
    const isha = haIsha !== null ? dhuhrLocal + haIsha : null;

    return {
      valid: true as const,
      fajr,
      sunrise,
      dhuhr,
      asrShafi,
      asrHanafi,
      maghrib,
      isha,
      lat,
      lng,
    };
  }, [latStr, lngStr, tzStr, fajrAngleStr, ishaAngleStr, dateStr]);

  const activeCity = CITY_PRESETS.find((c) => c.id === cityId);
  const displayCityName =
    cityId === "custom" ? customCityName.trim() || "Custom City" : activeCity?.label || "Delhi / NCR";

  const selectedAsr = !computed.valid
    ? null
    : activeFiqh === "hanafi"
    ? computed.asrHanafi
    : computed.asrShafi;

  const fiqhLabel =
    activeFiqh === "hanafi" ? "Hanafi" : activeFiqh === "shafi" ? "Shafi" : "Ahle Hadith";

  const primaryPrayers = computed.valid
    ? [
        { key: "fajr", label: "Fajr (Subh)", note: `Dawn (${fajrAngleStr}°)`, time: computed.fajr, highlight: false },
        { key: "sunrise", label: "Sunrise (Tulu)", note: "End of Fajr / Ishraq start", time: computed.sunrise, highlight: false },
        { key: "dhuhr", label: "Dhuhr (Zuhr)", note: "Midday after Zawal", time: computed.dhuhr, highlight: false },
        {
          key: "asr",
          label: `Asr (${fiqhLabel})`,
          note: activeFiqh === "hanafi" ? "Shadow = 2× + noon" : "Shadow = 1× + noon",
          time: selectedAsr,
          highlight: true,
        },
        { key: "maghrib", label: "Maghrib", note: "After sunset", time: computed.maghrib, highlight: false },
        { key: "isha", label: "Isha", note: `Night (${ishaAngleStr}°)`, time: computed.isha, highlight: false },
      ]
    : [];

  return (
    <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 ring-1 ring-inset ring-indigo-600/15">
            Hanafi · Shafi · Ahle Hadith
          </span>
          <h2 className="mt-2 text-lg font-bold text-slate-900 sm:text-xl">{name}</h2>
          <p className="mt-0.5 text-xs text-slate-600 sm:text-sm">
            Pick your city from the dropdown and select Hanafi, Shafi, or Ahle Hadith for Asr shadow timing.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setUse24h((prev) => !prev)}
          className="inline-flex min-h-[40px] items-center rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-indigo-400 hover:bg-indigo-50 hover:text-indigo-700"
        >
          {use24h ? "Format: 24-Hour" : "Format: 12-Hour AM/PM"}
        </button>
      </div>

      {/* Primary City Dropdown & Fiqh Dropdown */}
      <div className="mt-4 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        <label className="block text-sm font-semibold text-slate-800 sm:col-span-2">
          Select City (Dropdown)
          <select
            aria-label="Select City"
            value={cityId}
            onChange={(e) => applyCityChange(e.target.value)}
            className="mt-1.5 min-h-[44px] w-full rounded-xl border-2 border-blue-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-900 shadow-2xs focus:border-blue-600 focus:outline-none"
          >
            {CITY_PRESETS.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label} — {c.region}
              </option>
            ))}
          </select>
        </label>

        <label className="block text-sm font-semibold text-slate-800">
          Fiqh / Time School
          <select
            aria-label="Fiqh or Time School"
            value={activeFiqh}
            onChange={(e) => setActiveFiqh(e.target.value as FiqhMode)}
            className="mt-1.5 min-h-[44px] w-full rounded-xl border-2 border-indigo-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-900 shadow-2xs focus:border-indigo-600 focus:outline-none"
          >
            <option value="hanafi">Hanafi (2× Shadow)</option>
            <option value="shafi">Shafi (1× Shadow)</option>
            <option value="ahle-hadith">Ahle Hadith (1× Shadow)</option>
          </select>
        </label>

        <label className="block text-sm font-semibold text-slate-800">
          Date
          <input
            type="date"
            value={dateStr}
            onChange={(e) => setDateStr(e.target.value)}
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
          />
        </label>
      </div>

      {/* Quick Tap Buttons for Hanafi / Shafi / Ahle Hadith */}
      <div className="mt-3.5 flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-slate-500">Quick switch:</span>
        {(
          [
            ["hanafi", "Hanafi Time"],
            ["shafi", "Shafi Time"],
            ["ahle-hadith", "Ahle Hadith Time"],
          ] as [FiqhMode, string][]
        ).map(([mode, label]) => {
          const active = activeFiqh === mode;
          return (
            <button
              key={mode}
              type="button"
              onClick={() => setActiveFiqh(mode)}
              className={`min-h-[38px] rounded-full px-4 py-1.5 text-xs font-bold transition ${
                active
                  ? "bg-indigo-700 text-white shadow-xs"
                  : "border border-slate-200 bg-slate-50 text-slate-700 hover:border-indigo-400 hover:bg-indigo-50 hover:text-indigo-800"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* Fine-tune Latitude / Longitude / UTC Offset */}
      <div className="mt-4 grid gap-3.5 sm:grid-cols-3">
        <label className="block text-xs font-medium text-slate-700">
          Latitude (°)
          <input
            type="number"
            step="0.0001"
            value={latStr}
            onChange={(e) => {
              setCityId("custom");
              setLatStr(e.target.value);
            }}
            className="mt-1 min-h-[40px] w-full rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900"
          />
        </label>

        <label className="block text-xs font-medium text-slate-700">
          Longitude (°)
          <input
            type="number"
            step="0.0001"
            value={lngStr}
            onChange={(e) => {
              setCityId("custom");
              setLngStr(e.target.value);
            }}
            className="mt-1 min-h-[40px] w-full rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900"
          />
        </label>

        <label className="block text-xs font-medium text-slate-700">
          Timezone UTC Offset (hrs)
          <input
            type="number"
            step="0.5"
            value={tzStr}
            onChange={(e) => {
              setCityId("custom");
              setTzStr(e.target.value);
            }}
            className="mt-1 min-h-[40px] w-full rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900"
          />
        </label>
      </div>

      {cityId === "custom" && (
        <div className="mt-3 grid gap-3.5 sm:grid-cols-3">
          <label className="block text-xs font-medium text-slate-700">
            Custom City Name
            <input
              type="text"
              value={customCityName}
              onChange={(e) => setCustomCityName(e.target.value)}
              className="mt-1 min-h-[40px] w-full rounded-xl border border-slate-300 px-3 py-1.5 text-sm text-slate-900"
            />
          </label>
          <label className="block text-xs font-medium text-slate-700">
            Fajr Angle (°)
            <input
              type="number"
              step="0.5"
              min="8"
              max="22"
              value={fajrAngleStr}
              onChange={(e) => setFajrAngleStr(e.target.value)}
              className="mt-1 min-h-[40px] w-full rounded-xl border border-slate-300 px-3 py-1.5 text-sm text-slate-900"
            />
          </label>
          <label className="block text-xs font-medium text-slate-700">
            Isha Angle (°)
            <input
              type="number"
              step="0.5"
              min="8"
              max="22"
              value={ishaAngleStr}
              onChange={(e) => setIshaAngleStr(e.target.value)}
              className="mt-1 min-h-[40px] w-full rounded-xl border border-slate-300 px-3 py-1.5 text-sm text-slate-900"
            />
          </label>
        </div>
      )}

      {!computed.valid ? (
        <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          Enter valid latitude (-90 to 90), longitude (-180 to 180), and UTC offset.
        </div>
      ) : (
        <>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-900 px-4 py-3 text-white">
            <div>
              <div className="text-xs font-medium text-blue-200">
                Prayer Times · {dateStr}
              </div>
              <div className="text-base font-bold sm:text-lg">
                {displayCityName}
              </div>
            </div>
            <div className="text-right text-xs text-slate-300">
              <div>
                Lat {computed.lat.toFixed(2)}°, Lng {computed.lng.toFixed(2)}°
              </div>
              <div className="font-semibold text-emerald-300">
                Selected: {fiqhLabel}
              </div>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3" aria-live="polite">
            {primaryPrayers.map((p) => (
              <div
                key={p.key}
                className={`rounded-xl border p-3.5 sm:p-4 ${
                  p.highlight
                    ? "border-indigo-300 bg-indigo-50/80 ring-1 ring-indigo-500/20"
                    : "border-slate-200 bg-slate-50/70"
                }`}
              >
                <div className="text-xs font-semibold text-slate-600">{p.label}</div>
                <div
                  className={`mt-1 text-lg font-extrabold sm:text-xl ${
                    p.highlight ? "text-indigo-900" : "text-slate-900"
                  }`}
                >
                  {formatTime(p.time, use24h)}
                </div>
                <div className="mt-0.5 text-[11px] text-slate-500">{p.note}</div>
              </div>
            ))}
          </div>

          <div className="mt-5 overflow-hidden rounded-xl border border-slate-200">
            <div className="bg-slate-50 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-700">
              All Three Asr Shadow Timings — {displayCityName}
            </div>
            <div className="divide-y divide-slate-200 text-sm">
              <div className="flex items-center justify-between px-4 py-2.5">
                <div>
                  <span className="font-semibold text-slate-900">Hanafi Asr</span>
                  <span className="ml-2 text-xs text-slate-500">(2× shadow + noon shadow)</span>
                </div>
                <span className="font-bold text-indigo-800">
                  {formatTime(computed.asrHanafi, use24h)}
                </span>
              </div>
              <div className="flex items-center justify-between px-4 py-2.5">
                <div>
                  <span className="font-semibold text-slate-900">Shafi Asr</span>
                  <span className="ml-2 text-xs text-slate-500">(1× shadow + noon shadow)</span>
                </div>
                <span className="font-bold text-blue-800">
                  {formatTime(computed.asrShafi, use24h)}
                </span>
              </div>
              <div className="flex items-center justify-between px-4 py-2.5">
                <div>
                  <span className="font-semibold text-slate-900">Ahle Hadith Asr</span>
                  <span className="ml-2 text-xs text-slate-500">(1× shadow + noon shadow)</span>
                </div>
                <span className="font-bold text-emerald-800">
                  {formatTime(computed.asrShafi, use24h)}
                </span>
              </div>
            </div>
          </div>
        </>
      )}

      <p className="mt-4 text-xs text-slate-500">
        Astronomical calculations based on date, coordinates, and shadow ratio. Confirm local mosque Jamaat/Iqamah timings.
      </p>
    </div>
  );
}
