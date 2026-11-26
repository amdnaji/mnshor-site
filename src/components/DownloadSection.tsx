import {
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  FileArchive,
  Monitor,
  ShieldCheck,
  Smartphone,
  TabletSmartphone,
} from 'lucide-react';
import type { Translations } from '../data/translations';
import type { ReleaseInfo } from '../hooks/useLatestRelease';

interface DownloadSectionProps {
  t: Translations;
  release: ReleaseInfo;
}

const platformIconMap = {
  'windows-store': Monitor,
  android: Smartphone,
  ios: TabletSmartphone,
};

export function DownloadSection({ t, release }: DownloadSectionProps) {
  return (
    <section
      id="download"
      className="scroll-mt-24 border-t border-slate-200/80 bg-white py-20 dark:border-slate-800/80 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3.5 py-1 text-xs font-bold text-amber-800 dark:border-amber-500/30 dark:bg-amber-950/60 dark:text-amber-300">
            <span>{t.download.latestRelease}:</span>
            <span className="font-mono">{release.version}</span>
          </div>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            {t.download.title}
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            {t.download.subtitle}
          </p>
        </div>

        {/* Two Download Cards */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {/* MSI Card */}
          <div className="relative flex flex-col overflow-hidden rounded-2xl border-2 border-blue-600/80 bg-gradient-to-b from-blue-50/50 to-white p-6 shadow-md dark:border-blue-500/70 dark:from-blue-950/30 dark:to-slate-900">
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full bg-blue-600 px-3 py-1 text-xs font-bold text-white">
                {t.download.msiCard.badge}
              </span>
              <span dir="ltr" className="font-mono text-xs font-bold text-slate-500 dark:text-slate-400">
                win-x64 · {release.msiSizeLabel}
              </span>
            </div>

            <h3 className="mt-4 text-xl font-extrabold text-slate-900 dark:text-white">
              {t.download.msiCard.title}
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              {t.download.msiCard.desc}
            </p>

            <ul className="mt-5 flex-1 space-y-2.5">
              {t.download.msiCard.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-200"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <a
              href={release.msiUrl}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700"
            >
              <Download className="h-4 w-4" />
              <span>{t.download.msiCard.cta}</span>
            </a>
          </div>

          {/* Portable ZIP Card */}
          <div className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50/60 p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full bg-slate-200 px-3 py-1 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                {t.download.portableCard.badge}
              </span>
              <span dir="ltr" className="font-mono text-xs font-bold text-slate-500 dark:text-slate-400">
                win-x64 · {release.portableSizeLabel}
              </span>
            </div>

            <h3 className="mt-4 text-xl font-extrabold text-slate-900 dark:text-white">
              {t.download.portableCard.title}
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              {t.download.portableCard.desc}
            </p>

            <ul className="mt-5 flex-1 space-y-2.5">
              {t.download.portableCard.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-200"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <a
              href={release.portableUrl}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-bold text-slate-800 transition hover:border-blue-400 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:border-blue-500"
            >
              <FileArchive className="h-4 w-4 text-amber-600 dark:text-amber-400" />
              <span>{t.download.portableCard.cta}</span>
            </a>
          </div>
        </div>

        {/* Checksums & All Releases */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-6 text-xs font-semibold">
          <a
            href={release.checksumUrl}
            className="inline-flex items-center gap-1.5 text-emerald-700 hover:underline dark:text-emerald-400"
          >
            <ShieldCheck className="h-4 w-4" />
            <span>{t.download.checksumLink}</span>
          </a>
          <a
            href={release.releaseUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-slate-600 hover:text-blue-600 hover:underline dark:text-slate-300 dark:hover:text-blue-400"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>{t.download.allReleases}</span>
          </a>
        </div>

        {/* Coming Soon Platforms: Windows Store, Android, iOS */}
        <div className="mt-12 rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900/50">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100/90 px-3 py-1 text-xs font-bold text-amber-800 dark:bg-amber-950/70 dark:text-amber-300">
              <Clock className="h-3.5 w-3.5" />
              <span>{t.download.comingSoon.badge}</span>
            </span>
            <h3 className="mt-3 text-xl font-extrabold text-slate-900 dark:text-white">
              {t.download.comingSoon.title}
            </h3>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
              {t.download.comingSoon.subtitle}
            </p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {t.download.comingSoon.platforms.map((platform) => {
              const Icon = platformIconMap[platform.id];
              return (
                <div
                  key={platform.id}
                  className="flex flex-col rounded-xl border border-slate-200/90 bg-white/90 p-5 dark:border-slate-800 dark:bg-slate-950/70"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-800 dark:border-amber-500/30 dark:bg-amber-950/50 dark:text-amber-300">
                      {t.download.comingSoon.badge}
                    </span>
                  </div>
                  <h4 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
                    {platform.name}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {platform.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
