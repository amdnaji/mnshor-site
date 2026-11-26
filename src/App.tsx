import { useEffect, useState } from 'react';
import { ComparisonSection } from './components/ComparisonSection';
import { DownloadSection } from './components/DownloadSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ToolsShowcase } from './components/ToolsShowcase';
import { TrustMetrics } from './components/TrustMetrics';
import { translations, type Lang } from './data/translations';
import { useLatestRelease } from './hooks/useLatestRelease';

function detectInitialLang(): Lang {
  try {
    const saved = localStorage.getItem('mnshor-lang');
    if (saved === 'ar' || saved === 'en') return saved;
    const langs =
      navigator.languages && navigator.languages.length > 0
        ? navigator.languages
        : [navigator.language || 'en'];
    return (langs[0] || 'en').toLowerCase().startsWith('ar') ? 'ar' : 'en';
  } catch {
    return 'en';
  }
}

function detectInitialTheme(): 'light' | 'dark' {
  try {
    const saved = localStorage.getItem('mnshor-theme');
    return saved === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export default function App() {
  const [lang, setLang] = useState<Lang>(detectInitialLang);
  const [theme, setTheme] = useState<'light' | 'dark'>(detectInitialTheme);
  const release = useLatestRelease();

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title =
      lang === 'ar'
        ? 'مَنشُور — Mnshor | معالجة ملفات PDF والمستندات 100% محلياً في الذاكرة'
        : 'Mnshor — مَنشُور | 100% Local & In-Memory PDF & Document Suite';
  }, [lang]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const handleToggleLang = () => {
    setLang((prev) => {
      const next: Lang = prev === 'ar' ? 'en' : 'ar';
      try {
        localStorage.setItem('mnshor-lang', next);
      } catch {}
      return next;
    });
  };

  const handleToggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'light' ? 'dark' : 'light';
      try {
        localStorage.setItem('mnshor-theme', next);
      } catch {}
      return next;
    });
  };

  const t = translations[lang];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <Navbar
        lang={lang}
        t={t}
        theme={theme}
        stars={release.stars}
        onToggleLang={handleToggleLang}
        onToggleTheme={handleToggleTheme}
      />
      <main>
        <Hero lang={lang} t={t} release={release} />
        <TrustMetrics t={t} />
        <ToolsShowcase lang={lang} t={t} />
        <ComparisonSection t={t} />
        <DownloadSection t={t} release={release} />
        <FaqSection t={t} />
      </main>
      <Footer t={t} />
    </div>
  );
}
