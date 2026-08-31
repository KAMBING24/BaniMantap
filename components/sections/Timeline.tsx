export function Timeline({ items }: { items: { year: string; title: string; desc: string }[] }) {
  return (
    <div className="relative border-l border-stone-200 pl-6">
      {items.map((it, idx) => (
        <div key={idx} className="relative pb-8">
          <div className="absolute -left-[29px] h-3 w-3 rounded-full bg-emerald-700" />
          <div className="text-xs font-semibold text-emerald-700">{it.year}</div>
          <div className="font-semibold text-zinc-900">{it.title}</div>
          <div className="text-sm text-stone-600">{it.desc}</div>
        </div>
      ))}
    </div>
  );
}
