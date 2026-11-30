import { ChevronDown } from 'lucide-react';
import type { Translations } from '../data/translations';

interface FaqSectionProps {
  t: Translations;
}

export function FaqSection({ t }: FaqSectionProps) {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-24 border-t border-slate-200/80 bg-white py-16 sm:py-20 dark:border-slate-800/80 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
            {t.faq.eyebrow}
          </span>
          <h2
            id="faq-heading"
            className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white"
          >
            {t.faq.title}
          </h2>
        </div>

        <div className="mt-10 space-y-3">
          {t.faq.items.map((item, idx) => (
            <details
              key={item.q}
              open={idx === 0}
              className="faq-item overflow-hidden rounded-xl border border-slate-200 bg-slate-50/60 transition dark:border-slate-800 dark:bg-slate-900/70"
            >
              <summary className="flex min-h-12 w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-start text-sm font-bold text-slate-900 select-none focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-600 sm:text-base dark:text-white">
                <span>{item.q}</span>
                <ChevronDown
                  aria-hidden="true"
                  className="faq-chevron h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200"
                />
              </summary>
              <div className="border-t border-slate-200/80 bg-white px-5 py-4 text-sm leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
                {item.a}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
