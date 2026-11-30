import { useCallback, useEffect, useRef, useState } from 'react';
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
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const headerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const lastHeaderWidthRef = useRef(0);
  const isWideRef = useRef(false);

  const syncNavLayout = useCallback((forceMeasure = false) => {
    const header = headerRef.current;
    const inner = innerRef.current;
    const menu = menuRef.current;
    if (!header || !inner || !menu) return;

    const currentWidth = header.clientWidth;
    // While collapsed, only remeasure when header grows (or when forced, e.g. language change)
    if (!forceMeasure && !isWideRef.current && currentWidth <= lastHeaderWidthRef.current) {
      lastHeaderWidthRef.current = currentWidth;
      return;
    }
    lastHeaderWidthRef.current = currentWidth;

    const wasOpen =
      menu.matches(':popover-open') || menu.classList.contains(':popover-open');

    header.classList.add('is-measuring');
    header.classList.add('is-wide');
    menu.removeAttribute('popover');

    const fitsInline = inner.scrollWidth <= inner.clientWidth + 1;
    isWideRef.current = fitsInline;

    if (!fitsInline) {
      header.classList.remove('is-wide');
      menu.setAttribute('popover', 'auto');
      if (wasOpen) {
        try {
          menu.showPopover?.();
        } catch {
          // Ignore if already open or polyfill pending
        }
      }
    } else {
      setMenuOpen(false);
    }

    requestAnimationFrame(() => {
      header.classList.remove('is-measuring');
    });
  }, []);

  useEffect(() => {
    const header = headerRef.current;
    const menu = menuRef.current;
    if (!header || !menu) return;

    syncNavLayout(true);

    const observer = new ResizeObserver(() => {
      syncNavLayout(false);
    });
    observer.observe(header);
    observer.observe(menu);

    const onToggle = (event: Event) => {
      const toggleEvent = event as ToggleEvent;
      setMenuOpen(toggleEvent.newState === 'open');
    };
    menu.addEventListener('toggle', onToggle);

    return () => {
      observer.disconnect();
      menu.removeEventListener('toggle', onToggle);
    };
  }, [syncNavLayout]);

  // Re-measure when language or star count changes header width
  useEffect(() => {
    syncNavLayout(true);
  }, [lang, stars, syncNavLayout]);

  useEffect(() => {
    let rafId = 0;

    const updateActive = () => {
      const scrollY = window.scrollY;
      const offset = 150;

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

  const closePopoverIfOpen = () => {
    const menu = menuRef.current;
    if (!menu || isWideRef.current) return;
    try {
      menu.hidePopover?.();
    } catch {
      // Ignore if already closed
    }
  };

  const navLinks = [
    { id: 'tools', href: '#tools', label: t.nav.tools },
    { id: 'comparison', href: '#comparison', label: t.nav.comparison },
    { id: 'download', href: '#download', label: t.nav.download },
    { id: 'faq', href: '#faq', label: t.nav.faq },
  ];

  return (
    <header
      ref={headerRef}
      className="site-header sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-md transition-colors dark:border-slate-800/80 dark:bg-slate-950/90"
    >
      <div className="prism-bar h-[3px] w-full" />
      <div
        ref={innerRef}
        className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-2.5 sm:px-6 lg:px-8"
      >
        {/* Brand */}
        <a
          href="#"
          onClick={() => {
            setActiveSection(null);
            closePopoverIfOpen();
          }}
          className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          <img
            src="./favicon.svg"
            alt={t.brandName}
            width={40}
            height={40}
            className="h-9 w-9 shrink-0 drop-shadow-sm transition-transform duration-200 group-hover:scale-105 sm:h-10 sm:w-10"
          />
          <div className="flex flex-col leading-tight">
            <span className="text-base font-bold tracking-tight text-slate-900 sm:text-lg dark:text-white">
              {t.brandName}
            </span>
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {t.brandSub}
            </span>
          </div>
        </a>

        {/* Single Semantic Navigation Tree (Popover on narrow, Inline on wide) */}
        <nav
          aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Primary'}
          className="order-3 flex shrink-0 items-center md:order-2"
        >
          <button
            type="button"
            popoverTarget="site-menu"
            popoverTargetAction="toggle"
            aria-controls="site-menu"
            aria-expanded={menuOpen}
            aria-label={lang === 'ar' ? 'فتح أو إغلاق القائمة' : 'Toggle menu'}
            className="site-menu-trigger inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:border-blue-300 hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>

          <ul
            id="site-menu"
            ref={menuRef}
            {...({ popover: 'auto' } as Record<string, string>)}
            className="site-nav-menu gap-1 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-950 dark:shadow-black/50"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.href} className="shrink-0 whitespace-nowrap">
                  <a
                    href={link.href}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={closePopoverIfOpen}
                    className={`relative flex min-h-11 items-center rounded-xl px-3.5 py-2 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 md:min-h-9 md:rounded-lg md:px-3 md:py-1.5 ${
                      isActive
                        ? 'bg-blue-50 font-bold text-blue-700 dark:bg-blue-950/70 dark:text-blue-300'
                        : 'font-medium text-slate-700 hover:bg-slate-100/80 hover:text-blue-600 dark:text-slate-200 dark:hover:bg-slate-900 dark:hover:text-blue-400'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-3 bottom-0 hidden h-0.5 rounded-full bg-blue-600 md:block dark:bg-blue-400"
                      />
                    )}
                  </a>
                </li>
              );
            })}

            {/* Extra mobile-only actions inside the collapsed popover */}
            <li className="mobile-only-item mt-1.5 border-t border-slate-200 pt-2.5 dark:border-slate-800">
              <a
                href="#download"
                onClick={closePopoverIfOpen}
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-blue-700"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{t.nav.downloadCta}</span>
              </a>
            </li>
            <li className="mobile-only-item mt-1">
              <a
                href="https://github.com/amdnaji/mnshor"
                target="_blank"
                rel="noopener noreferrer"
                onClick={closePopoverIfOpen}
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
                {stars !== null && (
                  <span className="inline-flex items-center gap-1 font-mono text-xs text-amber-600 dark:text-amber-400">
                    <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    {stars}
                  </span>
                )}
              </a>
            </li>
          </ul>
        </nav>

        {/* Actions */}
        <div className="order-2 flex shrink-0 items-center gap-1.5 whitespace-nowrap sm:gap-2 md:order-3">
          <a
            href="https://github.com/amdnaji/mnshor"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-xs font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-100 sm:inline-flex dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-700"
            aria-label="GitHub Repository"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            {stars !== null && (
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-amber-600 dark:text-amber-400">
                <Star className="h-3 w-3 fill-current" aria-hidden="true" />
                {stars}
              </span>
            )}
          </a>

          <button
            type="button"
            onClick={onToggleLang}
            className="inline-flex h-11 min-w-11 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:h-9 sm:rounded-lg sm:px-2.5 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-500/50 dark:hover:text-blue-400"
            aria-label={lang === 'ar' ? 'Switch to English' : 'التبديل للعربية'}
            title={lang === 'ar' ? 'Switch to English' : 'التبديل للعربية'}
          >
            <Languages className="h-4 w-4" aria-hidden="true" />
            <span>{lang === 'ar' ? 'EN' : 'عربي'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:border-blue-300 hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:h-9 sm:w-9 sm:rounded-lg dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-500/50 dark:hover:text-amber-400"
            aria-label={theme === 'light' ? 'Enable dark mode' : 'Enable light mode'}
          >
            {theme === 'light' ? (
              <Moon className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Sun className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <a
            href="#download"
            className="hidden h-9 items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-700 sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.nav.downloadCta}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
