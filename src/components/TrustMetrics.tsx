import type { Translations } from '../data/translations';

interface TrustMetricsProps {
  t: Translations;
}

export function TrustMetrics({ t }: TrustMetricsProps) {
  const items = [
    { ...t.metrics.memory, color: 'text-blue-600 dark:text-blue-400' },
    { ...t.metrics.disk, color: 'text-emerald-600 dark:text-emerald-400' },
    { ...t.metrics.cloud, color: 'text-emerald-600 dark:text-emerald-400' },
    { ...t.metrics.license, color: 'text-amber-600 dark:text-amber-400' },
  ];

  return (
    <section className="border-b border-slate-200/80 bg-white py-8 dark:border-slate-800/80 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {items.map((item) => (
            <div
              key={item.label}
              className="flex flex-col items-center rounded-xl border border-slate-100 bg-slate-50/70 px-4 py-4 text-center dark:border-slate-800/80 dark:bg-slate-900/50"
            >
              <span dir="ltr" className={`font-mono text-2xl font-extrabold sm:text-3xl ${item.color}`}>
                {item.value}
              </span>
              <span className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
