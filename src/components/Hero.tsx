import {
  CheckCircle2,
  Cpu,
  Download,
  FileArchive,
  Github,
  HardDrive,
  Lock,
  ShieldCheck,
  WifiOff,
  Zap,
} from 'lucide-react';
import type { Lang, Translations } from '../data/translations';
import type { ReleaseInfo } from '../hooks/useLatestRelease';

interface HeroProps {
  lang: Lang;
  t: Translations;
  release: ReleaseInfo;
}

export function Hero({ lang, t, release }: HeroProps) {
  const m = t.hero.mockup;

  return (
    <section className="relative overflow-x-clip border-b border-slate-200/80 bg-gradient-to-b from-slate-50 via-white to-slate-50/70 pt-8 pb-14 sm:pt-16 sm:pb-24 dark:border-slate-800/80 dark:from-slate-950 dark:via-slate-900/60 dark:to-slate-950">
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-70" />
      <div className="pointer-events-none absolute -top-24 left-1/2 h-96 w-full max-w-[44rem] -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl dark:bg-blue-500/15" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Copy Column */}
          <div className="min-w-0 lg:col-span-6">
            <div className="mb-5 inline-flex max-w-full flex-wrap items-center gap-x-2 gap-y-1 rounded-2xl border border-blue-200 bg-blue-50/90 px-3.5 py-1.5 text-xs font-semibold text-blue-700 shadow-xs sm:rounded-full dark:border-blue-500/30 dark:bg-blue-950/60 dark:text-blue-300">
              <span className="inline-block h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
              <span className="font-mono text-[11px] font-bold text-amber-700 dark:text-amber-300">
                {release.version}
              </span>
              <span className="text-slate-400" aria-hidden="true">·</span>
              <span className="min-w-0">{t.hero.badge}</span>
            </div>

            <h1 className="text-3xl leading-[1.2] font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
              {t.hero.headlineStart}
              <span className="bg-gradient-to-r from-blue-600 via-blue-700 to-emerald-600 bg-clip-text text-transparent dark:from-blue-400 dark:via-sky-300 dark:to-emerald-400">
                {t.hero.headlineHighlight}
              </span>
              {t.hero.headlineEnd}
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:mt-5 sm:text-lg dark:text-slate-300">
              {t.hero.subtitle}
            </p>

            {/* CTAs */}
            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={release.msiUrl}
                className="inline-flex min-h-12 w-full flex-wrap items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-center text-sm font-bold text-white shadow-md shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700 sm:w-auto"
              >
                <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.hero.primaryCta}</span>
                <span dir="ltr" className="rounded-md bg-white/20 px-1.5 py-0.5 font-mono text-[11px]">
                  {release.msiSizeLabel}
                </span>
              </a>

              <a
                href={release.portableUrl}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 shadow-xs transition hover:border-blue-400 hover:text-blue-700 sm:w-auto dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-blue-500 dark:hover:text-blue-300"
              >
                <FileArchive className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                <span>{t.hero.secondaryCta}</span>
              </a>

              <a
                href="https://github.com/amdnaji/mnshor"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 sm:w-auto dark:text-slate-300 dark:hover:bg-slate-800/80 dark:hover:text-white"
              >
                <Github className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.hero.githubCta}</span>
              </a>
            </div>

            <div className="mt-5 flex items-start gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              <span>{t.hero.metaNote}</span>
            </div>
          </div>

          {/* Confidential Document Card */}
          <div className="min-w-0 lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-2xl shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/40">
              {/* Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-t-2xl border-b border-slate-200 bg-slate-50 px-4 py-2.5 dark:border-slate-800 dark:bg-slate-950/70">
                <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#E04F3E]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#F2A93B]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#3CA374]" />
                </div>
                <span className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-950/80 dark:text-emerald-300">
                  <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span className="truncate">{m.localBadge}</span>
                </span>
              </div>

              {/* Confidential Document Preview */}
              <div className="p-4 sm:p-5">
                <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 sm:p-4 dark:border-slate-800 dark:bg-slate-950/60">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span
                      dir="ltr"
                      className="min-w-0 break-all font-mono font-semibold text-slate-700 dark:text-slate-200"
                    >
                      {m.watermarkPreview.docTitle}
                    </span>
                    <span className="shrink-0 rounded-md bg-rose-100 px-2 py-0.5 text-[11px] font-bold text-rose-800 dark:bg-rose-950/70 dark:text-rose-300">
                      {m.watermarkPreview.engineLabel}
                    </span>
                  </div>

                  {/* Simulated Confidential Paper Page */}
                  <div className="relative overflow-hidden rounded-lg border border-slate-200 bg-white p-5 shadow-inner sm:p-7 dark:border-slate-700 dark:bg-slate-900">
                    <div className="space-y-3 opacity-70" aria-hidden="true">
                      <div className="h-3 w-2/5 rounded bg-slate-300 dark:bg-slate-700" />
                      <div className="h-2.5 w-full rounded bg-slate-200 dark:bg-slate-800" />
                      <div className="h-2.5 w-11/12 rounded bg-slate-200 dark:bg-slate-800" />
                      <div className="h-2.5 w-4/5 rounded bg-slate-200 dark:bg-slate-800" />
                      <div className="mt-4 grid grid-cols-3 gap-2.5">
                        <div className="h-11 rounded bg-slate-100 dark:bg-slate-800" />
                        <div className="h-11 rounded bg-slate-100 dark:bg-slate-800" />
                        <div className="h-11 rounded bg-slate-100 dark:bg-slate-800" />
                      </div>
                    </div>

                    {/* Diagonal Confidential Stamp */}
                    <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-2">
                      <div className="max-w-[92%] -rotate-6 rounded-lg border-2 border-dashed border-rose-500/65 bg-rose-500/10 px-3 py-2 text-center text-xs font-extrabold tracking-wider text-rose-700/90 sm:-rotate-12 sm:px-5 sm:py-2.5 sm:text-base sm:tracking-widest dark:border-rose-400/65 dark:text-rose-300">
                        {m.watermarkPreview.stampText}
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                    <span className="min-w-0">{m.watermarkPreview.modeLabel}</span>
                    <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {lang === 'ar' ? 'محفوظ محلياً فقط' : 'Local Only'}
                    </span>
                  </div>
                </div>

                {/* Live Telemetry Bar */}
                <div className="mt-4 grid grid-cols-1 gap-2 min-[380px]:grid-cols-2 sm:grid-cols-4">
                  <div className="flex min-w-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-[11px] font-semibold text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200">
                    <Cpu className="h-3.5 w-3.5 shrink-0 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                    <span className="truncate font-mono">{m.telemetry.memory}</span>
                  </div>
                  <div className="flex min-w-0 items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50/80 px-2.5 py-2 text-[11px] font-semibold text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-300">
                    <HardDrive className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span className="truncate font-mono">{m.telemetry.disk}</span>
                  </div>
                  <div className="flex min-w-0 items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50/80 px-2.5 py-2 text-[11px] font-semibold text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-300">
                    <WifiOff className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span className="truncate font-mono">{m.telemetry.network}</span>
                  </div>
                  <div className="flex min-w-0 items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50/80 px-2.5 py-2 text-[11px] font-semibold text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/50 dark:text-amber-300">
                    <Zap className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span dir="ltr" className="truncate font-mono">{m.telemetry.time}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
