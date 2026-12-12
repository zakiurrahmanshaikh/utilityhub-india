export interface FaqItem {
  q: string;
  a: string;
}

export default function FaqSection({ faqs }: { faqs: FaqItem[] }) {
  return (
    <section className="mt-12" aria-labelledby="faq">
      <h2 id="faq" className="text-2xl font-semibold">
        Frequently Asked Questions
      </h2>
      <div className="mt-4 space-y-3">
        {faqs.map((item) => (
          <details key={item.q} className="rounded-xl border bg-white p-4">
            <summary className="cursor-pointer font-semibold text-slate-900">{item.q}</summary>
            <p className="mt-2 text-sm text-slate-600">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
