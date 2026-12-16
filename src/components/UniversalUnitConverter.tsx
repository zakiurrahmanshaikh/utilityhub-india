"use client";

import { useMemo, useState } from "react";

type UnitCategory = "length" | "weight" | "volume" | "temperature";

interface UnitDef {
  id: string;
  label: string;
  factorToBase?: number;
}

const LENGTH_UNITS: UnitDef[] = [
  { id: "m", label: "Meters (m)", factorToBase: 1 },
  { id: "km", label: "Kilometers (km)", factorToBase: 1000 },
  { id: "cm", label: "Centimeters (cm)", factorToBase: 0.01 },
  { id: "mm", label: "Millimeters (mm)", factorToBase: 0.001 },
  { id: "mi", label: "Miles (mi)", factorToBase: 1609.344 },
  { id: "yd", label: "Yards (yd)", factorToBase: 0.9144 },
  { id: "ft", label: "Feet (ft)", factorToBase: 0.3048 },
  { id: "in", label: "Inches (in)", factorToBase: 0.0254 },
];

const WEIGHT_UNITS: UnitDef[] = [
  { id: "kg", label: "Kilograms (kg)", factorToBase: 1 },
  { id: "g", label: "Grams (g)", factorToBase: 0.001 },
  { id: "mg", label: "Milligrams (mg)", factorToBase: 0.000001 },
  { id: "lb", label: "Pounds (lb)", factorToBase: 0.45359237 },
  { id: "oz", label: "Ounces (oz)", factorToBase: 0.028349523125 },
  { id: "t", label: "Metric Tonnes (t)", factorToBase: 1000 },
];

const VOLUME_UNITS: UnitDef[] = [
  { id: "l", label: "Liters (L)", factorToBase: 1 },
  { id: "ml", label: "Milliliters (mL)", factorToBase: 0.001 },
  { id: "m3", label: "Cubic Meters (m³)", factorToBase: 1000 },
  { id: "gal_us", label: "US Gallons (gal)", factorToBase: 3.785411784 },
  { id: "qt_us", label: "US Quarts (qt)", factorToBase: 0.946352946 },
  { id: "pt_us", label: "US Pints (pt)", factorToBase: 0.473176473 },
  { id: "cup_us", label: "US Cups", factorToBase: 0.2365882365 },
  { id: "fl_oz_us", label: "US Fluid Ounces (fl oz)", factorToBase: 0.0295735295625 },
];

const TEMP_UNITS: UnitDef[] = [
  { id: "c", label: "Celsius (°C)" },
  { id: "f", label: "Fahrenheit (°F)" },
  { id: "k", label: "Kelvin (K)" },
];

function getUnitsForCategory(cat: UnitCategory): UnitDef[] {
  switch (cat) {
    case "length":
      return LENGTH_UNITS;
    case "weight":
      return WEIGHT_UNITS;
    case "volume":
      return VOLUME_UNITS;
    case "temperature":
      return TEMP_UNITS;
  }
}

function convertTemp(val: number, from: string, to: string): number {
  let celsius = val;
  if (from === "f") celsius = ((val - 32) * 5) / 9;
  else if (from === "k") celsius = val - 273.15;

  if (to === "c") return celsius;
  if (to === "f") return (celsius * 9) / 5 + 32;
  return celsius + 273.15;
}

export default function UniversalUnitConverter({ name }: { name: string }) {
  const [category, setCategory] = useState<UnitCategory>("length");
  const [valStr, setValStr] = useState("100");
  const [fromUnit, setFromUnit] = useState("m");

  const units = getUnitsForCategory(category);
  const currentFrom = units.some((u) => u.id === fromUnit) ? fromUnit : units[0].id;

  const handleCategoryChange = (nextCat: UnitCategory) => {
    setCategory(nextCat);
    const nextUnits = getUnitsForCategory(nextCat);
    setFromUnit(nextUnits[0].id);
  };

  const results = useMemo(() => {
    const num = parseFloat(valStr);
    if (!Number.isFinite(num)) return [];
    return units.map((u) => {
      let out = 0;
      if (category === "temperature") {
        out = convertTemp(num, currentFrom, u.id);
      } else {
        const fromDef = units.find((item) => item.id === currentFrom);
        const base = num * (fromDef?.factorToBase || 1);
        out = base / (u.factorToBase || 1);
      }
      return {
        id: u.id,
        label: u.label,
        formatted: out.toLocaleString(undefined, { maximumFractionDigits: 6 }),
      };
    });
  }, [valStr, units, category, currentFrom]);

  return (
    <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <h2 className="text-lg font-bold text-slate-900">{name}</h2>
      <p className="mt-1 text-xs text-slate-600 sm:text-sm">
        Convert length, weight, volume, and temperature instantly in your browser for global everyday and technical use.
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {(
          [
            ["length", "Length"],
            ["weight", "Weight & Mass"],
            ["volume", "Volume"],
            ["temperature", "Temperature"],
          ] as [UnitCategory, string][]
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => handleCategoryChange(key)}
            className={`min-h-[38px] rounded-xl px-3.5 py-1.5 text-xs font-bold transition ${
              category === key
                ? "bg-blue-700 text-white"
                : "border border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-slate-700">
          Value to Convert
          <input
            type="number"
            step="any"
            value={valStr}
            onChange={(e) => setValStr(e.target.value)}
            className="mt-1.5 min-h-[42px] w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900"
          />
        </label>
        <label className="block text-sm font-semibold text-slate-700">
          From Unit
          <select
            value={currentFrom}
            onChange={(e) => setFromUnit(e.target.value)}
            className="mt-1.5 min-h-[42px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900"
          >
            {units.map((u) => (
              <option key={u.id} value={u.id}>
                {u.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <dl className="mt-5 divide-y rounded-xl border border-slate-200 text-sm">
        {results.map((r) => (
          <div
            key={r.id}
            className={`flex items-center justify-between px-4 py-2.5 ${
              r.id === currentFrom ? "bg-blue-50/70" : ""
            }`}
          >
            <dt className="font-medium text-slate-700">{r.label}</dt>
            <dd className="font-bold text-slate-900">{r.formatted}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
