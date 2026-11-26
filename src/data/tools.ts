import type { Lang } from './translations';

export type ToolCategory = 'organize' | 'security' | 'convert';
export type PrismAccent = 'red' | 'amber' | 'emerald' | 'blue';

export interface ToolItem {
  id: string;
  number: string;
  category: ToolCategory;
  accent: PrismAccent;
  icon:
    | 'merge'
    | 'scissors'
    | 'rotate'
    | 'trash'
    | 'arrows'
    | 'shield'
    | 'stamp'
    | 'filetext'
    | 'pen'
    | 'presentation'
    | 'image'
    | 'images';
  title: Record<Lang, string>;
  shortDesc: Record<Lang, string>;
  badges: Record<Lang, string[]>;
  features: Record<Lang, string[]>;
}

export const toolsList: ToolItem[] = [
  {
    id: 'merge-pdf',
    number: '01',
    category: 'organize',
    accent: 'blue',
    icon: 'merge',
    title: { ar: 'دمج ملفات PDF', en: 'Merge PDF' },
    shortDesc: {
      ar: 'دمج عدة ملفات PDF في مستند واحد عالي الدقة بالكامل داخل الذاكرة.',
      en: 'Combine multiple PDF files into a single document entirely in memory.',
    },
    badges: {
      ar: ['سحب وإفلات', 'ترتيب بصري', 'عداد الصفحات'],
      en: ['Drag & Drop', 'Visual Reorder', 'Page Badges'],
    },
    features: {
      ar: [
        'رفع متعدد بالسحب والإفلات دون كتابة على القرص',
        'إعادة ترتيب الملفات بصرياً قبل الدمج النهائي',
        'عرض فوري لعدد صفحات كل ملف وحجمه',
        'تنزيل مباشر للمستند المدمج مع مؤشر زمن التنفيذ بالملي ثانية',
      ],
      en: [
        'Multi-file drag-and-drop upload directly into RAM',
        'Visual file reordering before merging',
        'Instant per-file page count and size badges',
        'Instant merged download with millisecond execution telemetry',
      ],
    },
  },
  {
    id: 'split-pdf',
    number: '02',
    category: 'organize',
    accent: 'red',
    icon: 'scissors',
    title: { ar: 'تقسيم واستخراج PDF', en: 'Split & Extract PDF' },
    shortDesc: {
      ar: 'استخراج نطاقات صفحات مخصصة أو فصل كل صفحة في ملف مستقل داخل أرشيف ZIP.',
      en: 'Extract custom page ranges or burst a PDF into individual pages inside a ZIP archive.',
    },
    badges: {
      ar: ['نطاقات مخصصة', 'وضع Burst ZIP'],
      en: ['Custom Ranges', 'Burst Mode ZIP'],
    },
    features: {
      ar: [
        'دعم صيغ النطاقات المخصصة بسهولة (مثل: 1-3, 5, 8-10)',
        'وضع الفصل الكامل (Burst Mode) لتحويل كل صفحة إلى PDF مستقل داخل أرشيف .zip في الذاكرة',
        'حفظ كامل لجودة المستند الأصلي والخطوط والروابط',
      ],
      en: [
        'Flexible range syntax support (e.g., 1-3, 5, 8-10)',
        'Burst Mode packages every page as an individual PDF inside an in-memory .zip archive',
        'Preserves original vector quality, fonts, and layout',
      ],
    },
  },
  {
    id: 'rotate-pdf',
    number: '03',
    category: 'organize',
    accent: 'amber',
    icon: 'rotate',
    title: { ar: 'تدوير صفحات PDF', en: 'Rotate PDF Pages' },
    shortDesc: {
      ar: 'تدوير جميع الصفحات أو صفحات محددة بزاوية 90° يميناً أو يساراً أو 180° مع معاينة حية.',
      en: 'Rotate all or specific pages by 90° CW, 90° CCW, or 180° with live thumbnail previews.',
    },
    badges: {
      ar: ['معاينة حية', 'تحديد فردي/زوجي', '100+ صفحة'],
      en: ['Live Previews', 'Odd/Even Batch', '100+ Pages'],
    },
    features: {
      ar: [
        'معاينة مصغّرة حية لكل صفحة عبر PDF.js',
        'تدوير فردي لكل صفحة أو دفعي للصفحات الفردية/الزوجية/النطاقات',
        'ترقيم صفحات المعاينة للتعامل السلس مع مستندات تتجاوز 100 صفحة',
      ],
      en: [
        'Live page thumbnail previews powered by Mozilla PDF.js',
        'Individual page rotation or odd/even/custom range batch rotation',
        'Paginated thumbnail view optimized for 100+ page documents',
      ],
    },
  },
  {
    id: 'remove-pages',
    number: '04',
    category: 'organize',
    accent: 'red',
    icon: 'trash',
    title: { ar: 'حذف صفحات PDF', en: 'Remove PDF Pages' },
    shortDesc: {
      ar: 'إزالة الصفحات غير المرغوب فيها بصرياً بالنقر أو عبر صيغ النطاقات.',
      en: 'Delete unwanted pages visually via click-to-remove cards or range expressions.',
    },
    badges: {
      ar: ['بطاقات تفاعلية', 'عكس التحديد', 'حماية ذكية'],
      en: ['Visual Cards', 'Invert Selection', 'Empty Safeguard'],
    },
    features: {
      ar: [
        'نقر مباشر على البطاقات المصغّرة لتحديد الصفحات المراد حذفها',
        'أزرار تحديد سريع: الفردية، الزوجية، وعكس التحديد',
        'حماية مدمجة تمنع إنتاج مستند فارغ عن طريق الخطأ',
      ],
      en: [
        'Click-to-remove visual thumbnail cards',
        'Quick selection controls: Odd, Even, and Invert selection',
        'Built-in safeguard preventing accidental empty documents',
      ],
    },
  },
  {
    id: 'reorder-pdf',
    number: '05',
    category: 'organize',
    accent: 'blue',
    icon: 'arrows',
    title: { ar: 'إعادة ترتيب وعكس الصفحات', en: 'Reorder & Reverse PDF' },
    shortDesc: {
      ar: 'إعادة تنظيم تسلسل صفحات المستند بصرياً أو عبر صيغة مخصصة أو عكس الترتيب بنقرة واحدة.',
      en: 'Rearrange page sequence visually, via custom order syntax, or reverse order in one click.',
    },
    badges: {
      ar: ['عكس N..1', 'قفز لموضع محدد', 'تسلسل مخصص'],
      en: ['Reverse N..1', 'Jump Position', 'Custom Sequence'],
    },
    features: {
      ar: [
        'نقل سريع للأول/الأخير/أعلى/أسفل أو القفز لموضع صفحة محدد',
        'عكس ترتيب المستند بالكامل (N..1) بنقرة واحدة',
        'دعم إدخال تسلسل مخصص مباشرةً (مثل: 3, 1, 2, 4-6)',
      ],
      en: [
        'Move first/last/up/down or jump directly to any target position',
        'One-click Reverse Order (N..1) for scanned documents',
        'Custom sequence expression syntax (e.g., 3, 1, 2, 4-6)',
      ],
    },
  },
  {
    id: 'metadata-sanitizer',
    number: '06',
    category: 'security',
    accent: 'emerald',
    icon: 'shield',
    title: { ar: 'البيانات الوصفية وتنظيف الخصوصية', en: 'Metadata & Privacy Sanitizer' },
    shortDesc: {
      ar: 'فحص وتعديل البيانات الوصفية أو مسح جميع الخصائص المخفية وتدفقات XMP بنقرة واحدة.',
      en: 'Inspect, edit, or completely wipe hidden PDF metadata and XMP streams in one click.',
    },
    badges: {
      ar: ['تنظيف بنقرة', 'مسح XMP', 'تعديل الحقول'],
      en: ['1-Click Sanitizer', 'XMP Wipe', 'Metadata Editor'],
    },
    features: {
      ar: [
        'عرض وتعديل العنوان، المؤلف، الموضوع، الكلمات المفتاحية، والمنشئ',
        'زر التنظيف الشامل للخصوصية لمسح كافة الخصائص المخفية وتدفقات XMP',
        'مثالي قبل مشاركة العقود والمناقصات والمستندات القانونية',
      ],
      en: [
        'Inspect and edit Title, Author, Subject, Keywords, Creator, and Producer',
        'One-Click Privacy Sanitizer strips all hidden properties and XMP streams',
        'Essential before sharing legal, financial, or procurement PDFs',
      ],
    },
  },
  {
    id: 'watermark-pdf',
    number: '07',
    category: 'security',
    accent: 'amber',
    icon: 'stamp',
    title: { ar: 'العلامة المائية (Watermark)', en: 'Watermark PDF' },
    shortDesc: {
      ar: 'إضافة علامات مائية نصية (بعربي متصل عبر HarfBuzz) أو شعارات صور مع معاينة حية ووضع الفسيفساء.',
      en: 'Stamp text or logo watermarks with Arabic shaping, live preview, 9-grid placement, and Mosaic Tiling.',
    },
    badges: {
      ar: ['تشكيل HarfBuzz', 'وضع الفسيفساء', 'نص وصورة'],
      en: ['HarfBuzz RTL', 'Mosaic Tiling', 'Text & Logo'],
    },
    features: {
      ar: [
        'علامات مائية نصية بدعم كامل لتشكيل الحروف العربية أو شعارات صور (PNG/JPG)',
        'تموضع بشبكة 9 نقاط أو وضع التكرار الشبكي (Mosaic Tiling)',
        'تحكم دقيق بالشفافية، زاوية التدوير، الطبقة (فوق/خلف المحتوى)، ونطاق الصفحات',
      ],
      en: [
        'Text watermarks with accurate Arabic shaping or image logo watermarks',
        '9-grid positioning or full-page Mosaic Tiling mode',
        'Fine control over opacity, rotation, Over/Below layer, and page range targeting',
      ],
    },
  },
  {
    id: 'sign-pdf',
    number: '08',
    category: 'security',
    accent: 'emerald',
    icon: 'pen',
    title: { ar: 'توقيع وختم المستندات', en: 'Sign PDF Document' },
    shortDesc: {
      ar: 'وقّع واختم ملفات PDF تفاعلياً في الذاكرة بخطوط النظام أو الرسم الحر أو رفع صورة الختم.',
      en: 'Sign and stamp PDFs interactively in memory with OS fonts, freehand canvas, or image stamps.',
    },
    badges: {
      ar: ['خطوط النظام', 'رسم حر', 'سحب وتغيير حجم'],
      en: ['OS Fonts', 'Freehand Draw', 'Drag & Resize'],
    },
    features: {
      ar: [
        'ثلاث طرق للتوقيع: الكتابة بخطوط النظام (عربي/إنجليزي)، الرسم الحر، أو رفع صورة التوقيع/الختم مع تلوين الحبر',
        'سحب وإفلات وتغيير حجم تفاعلي لحقول التوقيع والتاريخ والختم الرسمي على الصفحة',
        'معاينة عالية الدقة تدعم المستندات الكبيرة بسلاسة',
      ],
      en: [
        'Type with Arabic/English OS script fonts, Draw Freehand, or Upload Image/Stamp with ink tinting',
        'Interactive drag, drop, and resize for Signature, Date, and Official Stamp fields',
        'High-DPI live preview built for large documents smoothly',
      ],
    },
  },
  {
    id: 'office-md-to-pdf',
    number: '09',
    category: 'convert',
    accent: 'blue',
    icon: 'filetext',
    title: { ar: 'Word و Excel و Markdown إلى PDF', en: 'Word, Excel & Markdown to PDF' },
    shortDesc: {
      ar: 'حوّل ملفات .docx و .xlsx و .md إلى PDF جاهز للطباعة في الذاكرة دون الحاجة لـ Microsoft Office.',
      en: 'Convert .docx, .xlsx, and .md files into print-ready PDFs in RAM — no Microsoft Office needed.',
    },
    badges: {
      ar: ['Word .docx', 'Excel .xlsx', 'استوديو Markdown'],
      en: ['Word .docx', 'Excel .xlsx', 'Markdown Studio'],
    },
    features: {
      ar: [
        'Word (.docx): العناوين، الجداول، القوائم، التنسيقات، الصور، ودعم RTL/LTR',
        'Excel (.xlsx): اختيار أوراق متعددة، معاينة حية، أفقي/عمودي، A4/A3/Letter، تكرار الترويسات، وتخطيط الصفوف',
        'استوديو Markdown (.md): محرر حي مع قوالب عربية وإنجليزية، جداول، كتل برمجية، واكتشاف تلقائي للاتجاه',
      ],
      en: [
        'Word (.docx): Headings, tables, lists, inline styles, images, and RTL/LTR layout',
        'Excel (.xlsx): Multi-sheet selector, live preview, Landscape/Portrait, A4/A3/Letter, repeating headers & zebra striping',
        'Markdown (.md) Studio: Live editor with Arabic & English templates, tables, code blocks, and auto-direction',
      ],
    },
  },
  {
    id: 'pptx-pdf',
    number: '10',
    category: 'convert',
    accent: 'red',
    icon: 'presentation',
    title: { ar: 'التحويل الثنائي PowerPoint ↔ PDF', en: 'PowerPoint (.pptx) ↔ PDF' },
    shortDesc: {
      ar: 'تحويل ثنائي الاتجاه بين عروض PowerPoint وملفات PDF محلياً 100% داخل الذاكرة.',
      en: 'Bidirectional conversion between PowerPoint decks and PDF 100% locally in memory.',
    },
    badges: {
      ar: ['PPTX → PDF متجهي', 'PDF → PPTX', 'انتقاء الشرائح'],
      en: ['Vector PPTX → PDF', 'PDF → PPTX', 'Slide Picker'],
    },
    features: {
      ar: [
        'PPTX → PDF: معاينة مصغرة لانتقاء شرائح محددة، أشكال متجهية ومخططات وجداول، ملاحظات المتحدث، وأرقام الشرائح',
        'PDF → PPTX: تحويل بدقة عالية (144 / 216 DPI) إلى عروض PowerPoint صالحة بمقاس 16:9 أو 4:3 أو مطابقة الأصل',
        'شريط تقدم حي للرفع والتحويل وتحسين حجم الـ PDF الناتج',
      ],
      en: [
        'PPTX → PDF: Slide thumbnail inspector, per-slide selection, vector shapes/charts/tables, speaker notes & compact PDF output',
        'PDF → PPTX: High-DPI (144 / 216 DPI) rendering into valid .pptx decks with Match Source, 16:9, or 4:3 sizing',
        'Live upload & conversion progress bars with custom page ranges',
      ],
    },
  },
  {
    id: 'pdf-to-images',
    number: '11',
    category: 'convert',
    accent: 'amber',
    icon: 'image',
    title: { ar: 'PDF إلى صور واستخراج الصور المدمجة', en: 'PDF to Images & Image Extractor' },
    shortDesc: {
      ar: 'حوّل صفحات PDF إلى صور عالية الدقة (JPG/PNG/WebP) أو استخرج الصور المدمجة بدقتها الأصلية.',
      en: 'Render PDF pages to high-DPI JPG/PNG/WebP images or extract embedded raster images at native resolution.',
    },
    badges: {
      ar: ['حتى 300 DPI', 'JPG / PNG / WebP', 'استخراج XObject'],
      en: ['Up to 300 DPI', 'JPG / PNG / WebP', 'Extract Embedded'],
    },
    features: {
      ar: [
        'تحويل الصفحات إلى صور بجودة 150 / 216 / 300 DPI مع اختيار بصري للصفحات أو نطاقات مخصصة',
        'استخراج الصور المدمجة (XObject و SMask للشفافية) بدقتها الأصلية مع معرض معاينة وتنزيل فردي أو ZIP',
        'تنزيل فوري للصورة الواحدة أو أرشيف .zip في الذاكرة لعدة صفحات',
      ],
      en: [
        'Page-to-Image at Normal (150), High (216), or Ultra (300 DPI) in JPG, PNG, or WebP',
        'Extract Embedded Images scans /XObject streams (including /SMask transparency) at native resolution with preview gallery',
        'Direct single-page download or in-memory .zip archive for batch exports',
      ],
    },
  },
  {
    id: 'images-to-pdf',
    number: '12',
    category: 'convert',
    accent: 'emerald',
    icon: 'images',
    title: { ar: 'تحويل الصور إلى PDF', en: 'Images to PDF' },
    shortDesc: {
      ar: 'حوّل مجموعة صور (JPG/PNG/WebP/BMP/GIF) إلى مستند PDF جاهز للطباعة أو ملفات مستقلة في الذاكرة.',
      en: 'Convert multiple images (JPG, PNG, WebP, BMP, GIF) into print-ready PDFs 100% in memory.',
    },
    badges: {
      ar: ['تصحيح EXIF تلقائي', 'A4 / Fit / Letter', 'دمج أو ZIP'],
      en: ['Auto EXIF Fix', 'A4 / Fit / Letter', 'Merge or ZIP'],
    },
    features: {
      ar: [
        'رفع متعدد مع إضافة المزيد، ترتيب بصري وفرز (A–Z / Z–A / عكس)، وتدوير 90° فردي أو دفعي',
        'تصحيح تلقائي لاتجاه الصور عبر EXIF مع تحكم بالهوامش ومقاس الصفحة والاتجاه (عمودي/أفقي)',
        'خيار الدمج في ملف PDF واحد أو تصدير كل صورة في PDF مستقل داخل أرشيف ZIP',
      ],
      en: [
        'Multi-image upload, visual sorting (A–Z, Z–A, Reverse), and per-image or batch 90° rotation',
        'Automatic EXIF orientation fix with Page Orientation, Size (Fit/A4/Letter), and Margins controls',
        'Export merged into a single PDF or separate PDFs packaged in an in-memory ZIP',
      ],
    },
  },
];
