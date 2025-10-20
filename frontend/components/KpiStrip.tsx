import clsx from 'clsx';

type Kpi = { label: string; value: string | number; hint?: string };

export default function KpiStrip({ items, className }: { items: Kpi[]; className?: string }) {
  return (
    <div className={clsx('grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3', className)}>
      {items.map((k, i) => (
        <div key={i} className="rounded-xl border border-base card-surface px-4 py-3">
          <div className="text-xs text-gray-500">{k.label}</div>
          <div className="text-xl font-semibold">{k.value}</div>
          {k.hint && <div className="text-[11px] text-gray-500">{k.hint}</div>}
        </div>
      ))}
    </div>
  );
}


