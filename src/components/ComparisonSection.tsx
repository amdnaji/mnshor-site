import { CheckCircle2, XCircle } from 'lucide-react';
import type { Translations } from '../data/translations';

interface ComparisonSectionProps {
  t: Translations;
}

export function ComparisonSection({ t }: ComparisonSectionProps) {
  return (
    <section
      id="comparison"
      className="scroll-mt-20 border-t border-slate-200/80 bg-white py-20 dark:border-slate-800/80 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-emerald-100/80 px-3 py-1 text-xs font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
            {t.comparison.eyebrow}
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            {t.comparison.title}
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            {t.comparison.subtitle}
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-start">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950/70">
                  <th className="px-5 py-4 text-start text-xs font-bold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                    {t.comparison.colFeature}
                  </th>
                  <th className="bg-blue-50/70 px-5 py-4 text-start text-sm font-extrabold text-blue-700 dark:bg-blue-950/40 dark:text-blue-300">
                    {t.comparison.colMnshor}
                  </th>
                  <th className="px-5 py-4 text-start text-sm font-bold text-slate-600 dark:text-slate-400">
                    {t.comparison.colCloud}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {t.comparison.rows.map((row) => (
                  <tr key={row.feature} className="transition hover:bg-slate-50/60 dark:hover:bg-slate-800/30">
                    <td className="px-5 py-4 text-sm font-bold text-slate-900 dark:text-white">
                      {row.feature}
                    </td>
                    <td className="bg-blue-50/30 px-5 py-4 text-sm text-slate-800 dark:bg-blue-950/20 dark:text-slate-100">
                      <div className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        <span>{row.mnshor}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-500 dark:text-slate-400">
                      <div className="flex items-start gap-2.5">
                        <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500/80" />
                        <span>{row.cloud}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
