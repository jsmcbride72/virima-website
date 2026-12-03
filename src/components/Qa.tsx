export function Qa({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <div className="divide-y divide-line rounded-2xl border border-line bg-white">
      {items.map((item) => (
        <details key={item.question} className="px-4">
          <summary className="min-h-11 cursor-pointer py-3 text-base font-semibold text-ink-950">{item.question}</summary>
          <p className="pb-4 text-base leading-relaxed text-ink-700">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
