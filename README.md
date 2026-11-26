# Mnshor Site — موقع مَنشُور

Official landing page and showcase website for **[Mnshor (مَنشُور)](https://github.com/amdnaji/mnshor)** — a 100% local, in-memory PDF & document processing suite.

الموقع التعريفي الرسمي لمشروع **[مَنشُور (Mnshor)](https://github.com/amdnaji/mnshor)** — أداة محلية بالكامل لمعالجة ملفات PDF والمستندات داخل الذاكرة دون رفع سحابي.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 6**
- **Tailwind CSS 4**
- **Lucide Icons**
- Bilingual **Arabic (RTL)** & **English (LTR)** with Light/Dark theme support

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deployment

Automatically deployed to **GitHub Pages** on pushes to `main` via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).  
Supports both custom domains and subpath deployments via `VITE_BASE_PATH`.

## License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.
