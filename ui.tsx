import Link from "next/link";
import type { ReactNode } from "react";

export const H2 = ({ children }: { children: ReactNode }) => (
  <h2 className="mt-10 text-2xl font-semibold text-slate-900">{children}</h2>
);
export const P = ({ children }: { children: ReactNode }) => (
  <p className="mt-3 leading-relaxed text-slate-700">{children}</p>
);
export const UL = ({ children }: { children: ReactNode }) => (
  <ul className="mt-3 list-disc space-y-1.5 pl-5 text-slate-700">{children}</ul>
);
export const A = ({ to, children }: { to: string; children: ReactNode }) => (
  <Link href={`/tools/${to}`} className="text-blue-700 underline">
    {children}
  </Link>
);
export const Note = ({ children }: { children: ReactNode }) => (
  <p className="mt-6 text-sm leading-relaxed text-slate-600">
    <i>{children}</i>
  </p>
);
export const Table = ({ head, rows }: { head: string[]; rows: string[][] }) => (
  <div className="mt-4 overflow-x-auto">
    <table className="w-full min-w-[420px] border text-left text-sm">
      <thead className="bg-slate-50">
        <tr>
          {head.map((h) => (
            <th key={h} className="p-2">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i} className="border-t">
            {r.map((c, j) => (
              <td key={j} className="p-2">
                {c}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
