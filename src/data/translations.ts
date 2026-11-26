export type Lang = 'ar' | 'en';

export interface Translations {
  brandName: string;
  brandSub: string;
  nav: {
    features: string;
    tools: string;
    comparison: string;
    download: string;
    faq: string;
    downloadCta: string;
  };
  hero: {
    badge: string;
    headlineStart: string;
    headlineHighlight: string;
    headlineEnd: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    githubCta: string;
    metaNote: string;
    mockup: {
      localBadge: string;
      telemetry: {
        memory: string;
        disk: string;
        network: string;
        time: string;
      };
      watermarkPreview: {
        docTitle: string;
        stampText: string;
        modeLabel: string;
        engineLabel: string;
      };
    };
  };
  metrics: {
    memory: { value: string; label: string };
    disk: { value: string; label: string };
    cloud: { value: string; label: string };
    license: { value: string; label: string };
  };
  toolsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filters: {
      all: string;
      organize: string;
      security: string;
      convert: string;
    };
    viewDetails: string;
    modalTitle: string;
    keyCapabilities: string;
    runsLocallyNote: string;
    close: string;
  };
  comparison: {
    eyebrow: string;
    title: string;
    subtitle: string;
    colFeature: string;
    colMnshor: string;
    colCloud: string;
    rows: Array<{
      feature: string;
      mnshor: string;
      cloud: string;
    }>;
  };
  download: {
    eyebrow: string;
    title: string;
    subtitle: string;
    latestRelease: string;
    msiCard: {
      badge: string;
      title: string;
      desc: string;
      bullets: string[];
      cta: string;
    };
    portableCard: {
      badge: string;
      title: string;
      desc: string;
      bullets: string[];
      cta: string;
    };
    checksumLink: string;
    allReleases: string;
    comingSoon: {
      badge: string;
      title: string;
      subtitle: string;
      platforms: Array<{
        id: 'windows-store' | 'android' | 'ios';
        name: string;
        desc: string;
      }>;
    };
  };
  faq: {
    eyebrow: string;
    title: string;
    items: Array<{ q: string; a: string }>;
  };
  footer: {
    tagline: string;
    linksTitle: string;
    communityTitle: string;
    rights: string;
    madeWith: string;
  };
}

export const translations: Record<Lang, Translations> = {
  ar: {
    brandName: 'مَنشُور',
    brandSub: 'Mnshor',
    nav: {
      features: 'المميزات',
      tools: 'المميزات',
      comparison: 'لماذا مَنشُور؟',
      download: 'التحميل',
      faq: 'الأسئلة الشائعة',
      downloadCta: 'تحميل مَنشُور',
    },
    hero: {
      badge: 'مفتوح المصدر (MIT) · محلي 100% · سيادة كاملة على بياناتك',
      headlineStart: 'معالجة ملفات الـ PDF والمستندات ',
      headlineHighlight: 'محلي بالكامل',
      headlineEnd: '، دون سحابة ودون أثر.',
      subtitle:
        'سيادة كاملة على مستنداتك وخصوصية مطلقة بطبيعة التصميم. ادمج وقسّم ووقّع وأضف العلامات المائية ونظّف البيانات الوصفية وحوّل ملفات Word و Excel و PowerPoint و Markdown والصور — على جهازك مباشرةً، دون حاجة للإنترنت ودون أي رفع للسحابة.',
      primaryCta: 'تحميل مثبّت Windows (.msi)',
      secondaryCta: 'النسخة المحمولة (.zip)',
      githubCta: 'استكشف على GitHub',
      metaNote: 'مجاني تماماً ومفتوح المصدر · يعمل بدون إنترنت · لا يحتاج Microsoft Office',
      mockup: {
        localBadge: 'سري ومحلي 100% · دون شبكة',
        telemetry: {
          memory: 'MemoryStream (RAM)',
          disk: '0 KB كتابة قرص',
          network: '0 KB شبكة',
          time: '18 ms',
        },
        watermarkPreview: {
          docTitle: 'عقد_شراكة_سري_2026.pdf',
          stampText: 'نسخة سرية — للاستخدام الداخلي',
          modeLabel: 'معالجة سرية داخل الذاكرة دون مغادرة جهازك',
          engineLabel: 'سري · محلي',
        },
      },
    },
    metrics: {
      memory: { value: '100%', label: 'محلي بالكامل' },
      disk: { value: '0 KB', label: 'ملفات مؤقتة على القرص الصلب' },
      cloud: { value: '0 KB', label: 'بيانات تُرفع إلى السحابة' },
      license: { value: 'MIT', label: 'مجاني ومفتوح المصدر 100%' },
    },
    toolsSection: {
      eyebrow: 'القدرات والأدوات',
      title: 'أدوات احترافية متكاملة في محطة واحدة محلية',
      subtitle:
        'كل ما تحتاجه لمعالجة ملفات PDF والمستندات المكتبية بسرعة الملي ثانية وخصوصية مطلقة دون مغادرة جهازك.',
      filters: {
        all: 'الكل',
        organize: 'تنظيم وإدارة PDF',
        security: 'الخصوصية والتوقيع',
        convert: 'التحويلات المكتبية والصور',
      },
      viewDetails: 'استعراض المزايا',
      modalTitle: 'تفاصيل الأداة',
      keyCapabilities: 'أبرز القدرات والمزايا:',
      runsLocallyNote: 'تعمل هذه الأداة بالكامل داخل MemoryStream في الذاكرة العشوائية (0 KB Disk I/O).',
      close: 'إغلاق',
    },
    comparison: {
      eyebrow: 'لماذا مَنشُور؟',
      title: 'لا ترفع عقودك وملفاتك الحساسة لخوادم مجهولة',
      subtitle:
        'قارن بين تشغيل مَنشُور محلياً في الذاكرة العشوائية وبين مواقع معالجة الـ PDF السحابية التقليدية.',
      colFeature: 'المعيار',
      colMnshor: 'مَنشُور (محلي 100% في RAM)',
      colCloud: 'المواقع السحابية التقليدية',
      rows: [
        {
          feature: 'خصوصية المستندات',
          mnshor: 'تبقى على جهازك 100% داخل الذاكرة دون أي رفع للشبكة أو حفظ مؤقت',
          cloud: 'تُرفع ملفاتك لخوادم خارجية وتُخزّن مؤقتاً على أقراص الغير',
        },
        {
          feature: 'دعم العربية (RTL) والخطوط',
          mnshor: 'تشكيل عربي أصيل عبر SkiaSharp.HarfBuzz وخطوط النظام والإيموجي',
          cloud: 'غالباً تتقطع الحروف العربية أو تنعكس الجمل في التحويل والعلامات المائية',
        },
        {
          feature: 'العمل بدون إنترنت',
          mnshor: 'يعمل بكامل طاقته محلياً على جهازك دون اتصال بالإنترنت',
          cloud: 'يتطلب اتصالاً دائماً بالإنترنت ورفع/تنزيل بطيء للملفات الكبيرة',
        },
        {
          feature: 'حجم الملفات وعدد العمليات',
          mnshor: 'مُحسَّن للمستندات الضخمة وبلا حدود يومية أو قوائم انتظار',
          cloud: 'قيود صارمة على الحجم وعدد العمليات اليومية في الخطط المجانية',
        },
        {
          feature: 'التكلفة والترخيص',
          mnshor: 'مجاني بالكامل ومفتوح المصدر برخصة MIT (بدون اشتراكات أو إعلانات)',
          cloud: 'اشتراكات شهرية باهظة لفتح المزايا الأساسية أو إزالة القيود',
        },
      ],
    },
    download: {
      eyebrow: 'ابدأ الآن مجاناً',
      title: 'حمّل مَنشُور على جهازك في ثوانٍ',
      subtitle:
        'اختر مثبّت Windows الرسمي (MSI) لتشغيل تلقائي مع النظام، أو النسخة المحمولة (Portable ZIP) للتشغيل الفوري دون تثبيت.',
      latestRelease: 'أحدث إصدار',
      msiCard: {
        badge: 'الأكثر ملاءمة (موصى به)',
        title: 'مثبّت Windows الرسمي (.msi)',
        desc: 'يثبّت مَنشُور كخدمة محلية خفيفة ويضيف اختصاراً مباشراً إلى قائمة ابدأ وسطح المكتب.',
        bullets: [
          'جاهزة للعمل فوراً دون أي متطلبات إضافية',
          'تشغيل فوري بنقرة واحدة من سطح المكتب',
          'إزالة نظيفة بالكامل من إعدادات Windows',
        ],
        cta: 'تحميل المثبّت (.msi)',
      },
      portableCard: {
        badge: 'بدون تثبيت',
        title: 'النسخة المحمولة (Portable .zip)',
        desc: 'فك الضغط وشغّل مَنشُور مباشرة من أي مجلد أو ذاكرة USB دون الحاجة لصلاحيات تثبيت.',
        bullets: [
          'جاهزة للتشغيل الفوري دون إعدادات معقدة',
          'مثالية للتجربة السريعة أو الأجهزة المقيدة',
          'متطابقة في جميع الأدوات والأداء',
        ],
        cta: 'تحميل النسخة المحمولة (.zip)',
      },
      checksumLink: 'التحقق من البصمة (SHA256SUMS.txt)',
      allReleases: 'عرض جميع الإصدارات على GitHub',
      comingSoon: {
        badge: 'قريباً',
        title: 'قريباً على المتاجر والهواتف الذكية',
        subtitle: 'نعمل على إتاحة مَنشُور بنفس الخصوصية والعمل المحلي الكامل عبر المنصات التالية:',
        platforms: [
          {
            id: 'windows-store',
            name: 'Windows Store',
            desc: 'تثبيت وتحديث تلقائي مباشر عبر متجر Microsoft الرسمي.',
          },
          {
            id: 'android',
            name: 'Android',
            desc: 'معالجة مستنداتك على هاتفك الأندرويد محلياً دون إنترنت.',
          },
          {
            id: 'ios',
            name: 'iOS',
            desc: 'تطبيق محلي بالكامل لأجهزة iPhone و iPad بخصوصية تامة.',
          },
        ],
      },
    },
    faq: {
      eyebrow: 'الأسئلة الشائعة',
      title: 'كل ما يهمك معرفته عن مَنشُور',
      items: [
        {
          q: 'هل يرسل مَنشُور أي ملفات أو بيانات إحصائية إلى الإنترنت؟',
          a: 'إطلاقاً. تتم جميع العمليات محلياً 100% داخل الذاكرة العشوائية (MemoryStream) على جهازك دون أي اتصال خارجي أو رفع للسحابة أو حفظ ملفات مؤقتة على القرص.',
        },
        {
          q: 'هل أحتاج إلى تثبيت Microsoft Office لتحويل Word أو Excel أو PowerPoint؟',
          a: 'لا. يعتمد مَنشُور على محركات معالجة مدمجة ومفتوحة المصدر لتحويل ملفات .docx و .xlsx و .pptx من وإلى PDF مباشرة دون الحاجة لوجود Microsoft Office.',
        },
        {
          q: 'هل يدعم مَنشُور اللغة العربية بشكل سليم في التحويل والتوقيع والعلامة المائية؟',
          a: 'نعم، هذا من أبرز نقاط قوة مَنشُور. يستخدم محرك SkiaSharp.HarfBuzz لتشكيل الحروف العربية المتصلة ودعم اتجاه النص الثنائي (RTL/LTR) والخطوط المثبتة على نظامك بدقة عالية.',
        },
        {
          q: 'هل التطبيق مجاني للاستخدام الشخصي والتجاري؟',
          a: 'نعم، مَنشُور مفتوح المصدر بالكامل بموجب رخصة MIT، ويمكنك استخدامه وتعديله ونشره في عملك أو مؤسستك مجاناً وبلا أي قيود أو اشتراكات.',
        },
      ],
    },
    footer: {
      tagline:
        'سيادة كاملة على مستنداتك وبياناتك — محطة معالجة PDF ومستندات محلية 100% داخل الذاكرة العشوائية، تُبقي كل ملف على جهازك وحده.',
      linksTitle: 'روابط سريعة',
      communityTitle: 'المشروع والمجتمع',
      rights: 'مرخّص بموجب رخصة MIT مفتوحة المصدر.',
      madeWith: 'صُنع بشغف للمطورين والمؤسسات الباحثة عن الخصوصية.',
    },
  },
  en: {
    brandName: 'Mnshor',
    brandSub: 'مَنشُور',
    nav: {
      features: 'Features',
      tools: 'Features',
      comparison: 'Why Mnshor',
      download: 'Download',
      faq: 'FAQ',
      downloadCta: 'Download Mnshor',
    },
    hero: {
      badge: 'MIT Open Source · 100% Local · Full Data Sovereignty',
      headlineStart: 'PDF & Document Processing ',
      headlineHighlight: 'Completely Local',
      headlineEnd: '. Zero Cloud, Zero Trace.',
      subtitle:
        'Full sovereignty over your documents and complete privacy by design. Merge, split, sign, watermark, sanitize, and convert Word, Excel, PowerPoint, Markdown, and images — completely offline, with no internet required and no cloud uploads.',
      primaryCta: 'Download Windows Installer (.msi)',
      secondaryCta: 'Portable ZIP (.zip)',
      githubCta: 'View on GitHub',
      metaNote: '100% Free & Open Source · Works Offline · No Microsoft Office Required',
      mockup: {
        localBadge: 'Confidential · 100% Offline',
        telemetry: {
          memory: 'MemoryStream (RAM)',
          disk: '0 KB Disk I/O',
          network: '0 KB Network',
          time: '18 ms',
        },
        watermarkPreview: {
          docTitle: 'confidential_partnership_2026.pdf',
          stampText: 'CONFIDENTIAL — INTERNAL USE',
          modeLabel: 'Private in-memory processing — never leaves your device',
          engineLabel: 'Confidential',
        },
      },
    },
    metrics: {
      memory: { value: '100%', label: 'Completely Local' },
      disk: { value: '0 KB', label: 'Temporary Disk Writes' },
      cloud: { value: '0 KB', label: 'Data Sent to Cloud' },
      license: { value: 'MIT', label: 'Free & Open Source Forever' },
    },
    toolsSection: {
      eyebrow: 'Capabilities & Tools',
      title: 'Professional Tools in One Local Workstation',
      subtitle:
        'Everything you need to process PDFs and office documents in milliseconds with absolute privacy — right on your machine.',
      filters: {
        all: 'All',
        organize: 'Organize PDF',
        security: 'Privacy & Signing',
        convert: 'Office & Image Converters',
      },
      viewDetails: 'Explore Features',
      modalTitle: 'Tool Capabilities',
      keyCapabilities: 'Key Features:',
      runsLocallyNote: 'Executes 100% inside MemoryStream in RAM with zero temporary disk writes.',
      close: 'Close',
    },
    comparison: {
      eyebrow: 'Why Mnshor?',
      title: 'Stop Uploading Sensitive Contracts to Unknown Servers',
      subtitle:
        'See how Mnshor’s local in-memory architecture compares against traditional cloud-based PDF websites.',
      colFeature: 'Criteria',
      colMnshor: 'Mnshor (100% Local in RAM)',
      colCloud: 'Cloud PDF Websites',
      rows: [
        {
          feature: 'Document Privacy',
          mnshor: 'Stays 100% on your machine in RAM — zero uploads, zero temp disk files',
          cloud: 'Files are uploaded to third-party servers and written to remote storage',
        },
        {
          feature: 'Arabic (RTL) & Complex Scripts',
          mnshor: 'Native HarfBuzz shaping, connected ligatures, bidirectional layout & OS fonts',
          cloud: 'Often breaks Arabic glyphs, disconnects letters, or reverses RTL text',
        },
        {
          feature: 'Offline Capability',
          mnshor: 'Works at full speed completely offline right on your device',
          cloud: 'Requires constant internet and slow upload/download for large files',
        },
        {
          feature: 'File Size & Usage Limits',
          mnshor: 'Built for large documents with unlimited operations and zero queues',
          cloud: 'Strict file size caps, daily limits, and throttling on free tiers',
        },
        {
          feature: 'Cost & Licensing',
          mnshor: '100% Free & Open Source under MIT License — no subscriptions or ads',
          cloud: 'Expensive monthly subscriptions to unlock essential tools',
        },
      ],
    },
    download: {
      eyebrow: 'Get Started Free',
      title: 'Install Mnshor on Your Machine in Seconds',
      subtitle:
        'Choose the official Windows MSI installer for seamless background service integration, or grab the zero-install Portable ZIP.',
      latestRelease: 'Latest Release',
      msiCard: {
        badge: 'Recommended',
        title: 'Official Windows Installer (.msi)',
        desc: 'Installs Mnshor as a lightweight local background service with instant Desktop & Start Menu launch.',
        bullets: [
          'Ready to run immediately with no extra prerequisites',
          'Instant one-click desktop launch',
          'Clean uninstall via standard Windows Apps settings',
        ],
        cta: 'Download Installer (.msi)',
      },
      portableCard: {
        badge: 'Zero Install',
        title: 'Portable Package (.zip)',
        desc: 'Extract and run Mnshor directly from any folder or USB drive without administrator installation.',
        bullets: [
          'Self-contained package ready to launch out of the box',
          'Ideal for quick trials or restricted environments',
          'Identical performance and all document tools',
        ],
        cta: 'Download Portable (.zip)',
      },
      checksumLink: 'Verify Checksums (SHA256SUMS.txt)',
      allReleases: 'View All Releases on GitHub',
      comingSoon: {
        badge: 'Coming Soon',
        title: 'Coming Soon to App Stores & Mobile',
        subtitle: 'Bringing the same 100% local privacy and offline sovereignty to more platforms:',
        platforms: [
          {
            id: 'windows-store',
            name: 'Windows Store',
            desc: 'Seamless installation and automatic updates directly via Microsoft Store.',
          },
          {
            id: 'android',
            name: 'Android',
            desc: 'Process your documents locally on Android with zero internet required.',
          },
          {
            id: 'ios',
            name: 'iOS',
            desc: 'A completely local companion app for iPhone and iPad with full privacy.',
          },
        ],
      },
    },
    faq: {
      eyebrow: 'FAQ',
      title: 'Frequently Asked Questions',
      items: [
        {
          q: 'Does Mnshor send any files or telemetry to the internet?',
          a: 'Never. Every operation runs 100% locally inside MemoryStream in RAM on your device. No files leave your machine and no temporary files are written to disk.',
        },
        {
          q: 'Do I need Microsoft Office installed to convert Word, Excel, or PowerPoint?',
          a: 'No. Mnshor uses built-in open-source processing engines to parse and render .docx, .xlsx, and .pptx files natively without requiring Microsoft Office.',
        },
        {
          q: 'How well does Mnshor handle Arabic (RTL) documents and watermarks?',
          a: 'Arabic is a first-class citizen in Mnshor. It uses SkiaSharp.HarfBuzz for accurate ligature shaping, bidirectional (RTL/LTR) text flow, system fonts, and vector emoji rendering.',
        },
        {
          q: 'Is Mnshor free for personal and commercial use?',
          a: 'Yes! Mnshor is 100% open-source under the permissive MIT License. You can use, customize, and deploy it personally or across your enterprise completely free of charge.',
        },
      ],
    },
    footer: {
      tagline:
        'Complete sovereignty over your documents — a 100% local, in-memory PDF and document suite that keeps every file strictly on your device.',
      linksTitle: 'Quick Links',
      communityTitle: 'Project & Community',
      rights: 'Released under the MIT Open Source License.',
      madeWith: 'Engineered for privacy-first professionals and developers.',
    },
  },
};
