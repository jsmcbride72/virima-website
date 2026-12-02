export function Qa({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <div className="divide-y divide-line rounded-2xl border border-line bg-white">
      {items.map((item) => (
        <details key={item.question} className="px-4 py-3">
          <summary className="cursor-pointer text-base font-semibold text-ink-950">{item.question}</summary>
          <p className="mt-2 text-sm leading-relaxed text-ink-500">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
