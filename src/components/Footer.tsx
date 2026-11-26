import { Github } from 'lucide-react';
import type { Translations } from '../data/translations';

interface FooterProps {
  t: Translations;
}

export function Footer({ t }: FooterProps) {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 py-12 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-6">
            <div className="flex items-center gap-3">
              <img src="./favicon.svg" alt={t.brandName} className="h-9 w-9" />
              <div>
                <span className="text-base font-extrabold text-slate-900 dark:text-white">
                  {t.brandName}
                </span>
                <span className="mx-1.5 text-slate-400">·</span>
                <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                  {t.brandSub}
                </span>
              </div>
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {t.footer.tagline}
            </p>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-bold tracking-wide text-slate-900 uppercase dark:text-white">
              {t.footer.linksTitle}
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <a href="#tools" className="hover:text-blue-600 dark:hover:text-blue-400">
                  {t.nav.tools}
                </a>
              </li>
              <li>
                <a href="#comparison" className="hover:text-blue-600 dark:hover:text-blue-400">
                  {t.nav.comparison}
                </a>
              </li>
              <li>
                <a href="#download" className="hover:text-blue-600 dark:hover:text-blue-400">
                  {t.nav.download}
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-blue-600 dark:hover:text-blue-400">
                  {t.nav.faq}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-bold tracking-wide text-slate-900 uppercase dark:text-white">
              {t.footer.communityTitle}
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <a
                  href="https://github.com/amdnaji/mnshor"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-blue-600 dark:hover:text-blue-400"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub Repository</span>
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/amdnaji/mnshor/releases"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-600 dark:hover:text-blue-400"
                >
                  Releases
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/amdnaji/mnshor/issues"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-600 dark:hover:text-blue-400"
                >
                  Issues &amp; Feedback
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/amdnaji/mnshor/blob/main/LICENSE"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-600 dark:hover:text-blue-400"
                >
                  MIT License
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row dark:border-slate-800 dark:text-slate-400">
          <span>
            © {new Date().getFullYear()} Mnshor (مَنشُور). {t.footer.rights}
          </span>
          <span>{t.footer.madeWith}</span>
        </div>
      </div>
    </footer>
  );
}
