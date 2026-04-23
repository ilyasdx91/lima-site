# lima-site

Маркетинговый сайт Lima — фарм-ERP/CRM платформа.

## Стек

- Vite 5 (MPA: 6 страниц)
- SCSS (`@use` / `@forward`)
- GSAP 3 + ScrollTrigger
- Vanilla JS (без фреймворков)

## Страницы

- `/` — главная (hero, продукты, модули, юзкейсы, кейсы)
- `/products.html` — CRM / Agent / Admin
- `/modules.html` — 7 модулей + интеграция 1С
- `/industry.html` — специфика фармы
- `/about.html` — о компании, таймлайн
- `/contacts.html` — контакты + форма

## Разработка

```bash
npm install
npm run dev     # http://127.0.0.1:5180
npm run build   # → dist/
npm run preview # превью прод-сборки
```

## Деплой

Netlify: `netlify.toml` настроен на `npm run build` → `dist/`.
