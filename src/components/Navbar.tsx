import { useEffect, useState } from 'react';
import { Download, Github, Languages, Menu, Moon, Star, Sun, X } from 'lucide-react';
import type { Lang, Translations } from '../data/translations';

interface NavbarProps {
  lang: Lang;
  t: Translations;
  theme: 'light' | 'dark';
  stars: number | null;
  onToggleLang: () => void;
  onToggleTheme: () => void;
}

const SECTION_IDS = ['tools', 'comparison', 'download', 'faq'] as const;

export function Navbar({
  lang,
  t,
  theme,
  stars,
  onToggleLang,
  onToggleTheme,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  useEffect(() => {
    let rafId = 0;

    const updateActive = () => {
      const scrollY = window.scrollY;
      const offset = 150;

      // Near bottom of page -> highlight last section
      if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40) {
        setActiveSection(SECTION_IDS[SECTION_IDS.length - 1]);
        return;
      }

      let current: string | null = null;
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + scrollY;
        if (scrollY + offset >= top) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const navLinks = [
    { id: 'tools', href: '#tools', label: t.nav.tools },
    { id: 'comparison', href: '#comparison', label: t.nav.comparison },
    { id: 'download', href: '#download', label: t.nav.download },
    { id: 'faq', href: '#faq', label: t.nav.faq },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-md transition-colors dark:border-slate-800/80 dark:bg-slate-950/85">
      <div className="prism-bar h-[3px] w-full" />
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#"
          onClick={() => setActiveSection(null)}
          className="group flex items-center gap-3 focus:outline-none"
        >
          <img
            src="./favicon.svg"
            alt={t.brandName}
            className="h-10 w-10 drop-shadow-sm transition-transform duration-200 group-hover:scale-105"
          />
          <div className="flex flex-col leading-tight">
            <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
              {t.brandName}
            </span>
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {t.brandSub}
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1.5 md:flex">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative rounded-lg px-3 py-1.5 text-sm transition-colors ${
                  isActive
                    ? 'bg-blue-50 font-bold text-blue-700 dark:bg-blue-950/70 dark:text-blue-300'
                    : 'font-medium text-slate-600 hover:bg-slate-100/80 hover:text-blue-600 dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-blue-400'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute inset-x-3 -bottom-1 h-0.5 rounded-full bg-blue-600 dark:bg-blue-400" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <a
            href="https://github.com/amdnaji/mnshor"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-100 sm:inline-flex dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-700"
            aria-label="GitHub Repository"
          >
            <Github className="h-4 w-4" />
            {stars !== null && (
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-amber-600 dark:text-amber-400">
                <Star className="h-3 w-3 fill-current" />
                {stars}
              </span>
            )}
          </a>

          <button
            type="button"
            onClick={onToggleLang}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-500/50 dark:hover:text-blue-400"
            title={lang === 'ar' ? 'Switch to English' : 'التبديل للعربية'}
          >
            <Languages className="h-4 w-4" />
            <span>{lang === 'ar' ? 'EN' : 'عربي'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition hover:border-blue-300 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-500/50 dark:hover:text-amber-400"
            aria-label={theme === 'light' ? 'Enable dark mode' : 'Enable light mode'}
          >
            {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>

          <a
            href="#download"
            className="hidden items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-700 sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{t.nav.downloadCta}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-700 md:hidden dark:border-slate-800 dark:text-slate-200"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden dark:border-slate-800 dark:bg-slate-950">
          <div className="flex flex-col gap-1.5">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2 text-sm transition ${
                    isActive
                      ? 'bg-blue-50 font-bold text-blue-700 dark:bg-blue-950/70 dark:text-blue-300'
                      : 'font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-900'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href="#download"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white"
            >
              <Download className="h-4 w-4" />
              <span>{t.nav.downloadCta}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
