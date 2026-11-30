import { useEffect, useId, useRef, useState } from 'react';
import {
  ArrowLeftRight,
  CheckCircle2,
  FileImage,
  FilePlus2,
  FileText,
  Images,
  PenTool,
  Presentation,
  RotateCw,
  Scissors,
  ShieldCheck,
  Stamp,
  Trash2,
  X,
} from 'lucide-react';
import { toolsList, type PrismAccent, type ToolCategory, type ToolItem } from '../data/tools';
import type { Lang, Translations } from '../data/translations';

interface ToolsShowcaseProps {
  lang: Lang;
  t: Translations;
}

const iconMap = {
  merge: FilePlus2,
  scissors: Scissors,
  rotate: RotateCw,
  trash: Trash2,
  arrows: ArrowLeftRight,
  shield: ShieldCheck,
  stamp: Stamp,
  filetext: FileText,
  pen: PenTool,
  presentation: Presentation,
  image: FileImage,
  images: Images,
};

const accentStyles: Record<PrismAccent, { bar: string; iconBg: string; badge: string }> = {
  blue: {
    bar: 'bg-[#2E78D2]',
    iconBg: 'bg-blue-50 text-blue-600 dark:bg-blue-950/70 dark:text-blue-400',
    badge: 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300',
  },
  red: {
    bar: 'bg-[#E04F3E]',
    iconBg: 'bg-rose-50 text-rose-600 dark:bg-rose-950/70 dark:text-rose-400',
    badge: 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300',
  },
  amber: {
    bar: 'bg-[#F2A93B]',
    iconBg: 'bg-amber-50 text-amber-700 dark:bg-amber-950/70 dark:text-amber-400',
    badge: 'bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300',
  },
  emerald: {
    bar: 'bg-[#3CA374]',
    iconBg: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-400',
    badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300',
  },
};

export function ToolsShowcase({ lang, t }: ToolsShowcaseProps) {
  const [filter, setFilter] = useState<'all' | ToolCategory>('all');
  const [selectedTool, setSelectedTool] = useState<ToolItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedTool) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedTool]);

  // Fallback for browsers without native <dialog closedby="any"> light-dismiss
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  const filteredTools =
    filter === 'all' ? toolsList : toolsList.filter((item) => item.category === filter);

  const filterButtons: Array<{ id: 'all' | ToolCategory; label: string }> = [
    { id: 'all', label: t.toolsSection.filters.all },
    { id: 'organize', label: t.toolsSection.filters.organize },
    { id: 'security', label: t.toolsSection.filters.security },
    { id: 'convert', label: t.toolsSection.filters.convert },
  ];

  const SelectedIcon = selectedTool ? iconMap[selectedTool.icon] : null;

  return (
    <section
      id="tools"
      className="scroll-mt-20 bg-slate-50/80 py-16 sm:py-20 dark:bg-slate-900/40"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-blue-100/80 px-3 py-1 text-xs font-bold tracking-wide text-blue-700 dark:bg-blue-950 dark:text-blue-300">
            {t.toolsSection.eyebrow}
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            {t.toolsSection.title}
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            {t.toolsSection.subtitle}
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {filterButtons.map((btn) => {
            const active = filter === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(btn.id)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
                  active
                    ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/20'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-500/50'
                }`}
              >
                {btn.label}
              </button>
            );
          })}
        </div>

        {/* Tools Grid */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTools.map((tool) => {
            const Icon = iconMap[tool.icon];
            const style = accentStyles[tool.accent];
            return (
              <article key={tool.id} className="flex">
                <button
                  type="button"
                  onClick={() => setSelectedTool(tool)}
                  className="group relative flex w-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 text-start shadow-xs transition duration-200 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500/50"
                >
                  <div className={`absolute inset-x-0 top-0 h-1 ${style.bar}`} />

                  <div className="flex w-full items-start justify-between gap-3">
                    <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${style.iconBg}`}>
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs font-bold text-slate-400 dark:text-slate-500">
                      #{tool.number}
                    </span>
                  </div>

                  <h3 className="mt-4 text-base font-bold text-slate-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                    {tool.title[lang]}
                  </h3>

                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {tool.shortDesc[lang]}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {tool.badges[lang].map((badge) => (
                      <span
                        key={badge}
                        className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${style.badge}`}
                      >
                        {badge}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 w-full border-t border-slate-100 pt-3 text-xs font-semibold text-blue-600 dark:border-slate-800 dark:text-blue-400">
                    {t.toolsSection.viewDetails} →
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>

      {/* Native Modal <dialog> */}
      <dialog
        ref={dialogRef}
        {...({ closedby: 'any' } as Record<string, string>)}
        aria-labelledby={titleId}
        onClose={() => {
          if (dialogRef.current) dialogRef.current.returnValue = '';
          setSelectedTool(null);
        }}
        className="m-auto max-h-[90dvh] w-[min(32rem,calc(100dvw-2rem))] max-w-none overflow-y-auto rounded-2xl border border-slate-200 bg-white p-0 text-slate-900 shadow-2xl dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
      >
        {selectedTool && SelectedIcon && (
          <div>
            <div className={`h-1.5 w-full ${accentStyles[selectedTool.accent].bar}`} />
            <div className="p-5 sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex min-w-0 items-center gap-3">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                      accentStyles[selectedTool.accent].iconBg
                    }`}
                  >
                    <SelectedIcon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <span className="font-mono text-xs font-bold text-slate-400">
                      #{selectedTool.number} · {t.toolsSection.modalTitle}
                    </span>
                    <h1 id={titleId} className="text-lg font-extrabold text-slate-900 dark:text-white">
                      {selectedTool.title[lang]}
                    </h1>
                  </div>
                </div>
                <form method="dialog">
                  <button
                    type="submit"
                    value="close"
                    autoFocus
                    className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:hover:bg-slate-800 dark:hover:text-slate-200"
                    aria-label={t.toolsSection.close}
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </form>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {selectedTool.shortDesc[lang]}
              </p>

              <div className="mt-5">
                <h2 className="text-xs font-bold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                  {t.toolsSection.keyCapabilities}
                </h2>
                <ul className="mt-3 space-y-2.5">
                  {selectedTool.features[lang].map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/80 px-3.5 py-2.5 text-xs font-medium text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-300">
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.toolsSection.runsLocallyNote}</span>
              </div>

              <form method="dialog" className="mt-5 flex justify-end">
                <button
                  type="submit"
                  value="close"
                  className="cursor-pointer rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-bold text-white hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-700"
                >
                  {t.toolsSection.close}
                </button>
              </form>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
