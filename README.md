# Дентал Студио — лендинг стоматологии

Одностраничный сайт частной стоматологической клиники: адаптивная вёрстка,
рабочая форма записи и оптимизация под поиск.

> Демо-проект для портфолио. Клиника, врачи и отзывы вымышлены.

**🔗 Живая демонстрация:** https://dental-landing-taupe.vercel.app

![Превью лендинга](docs/preview.png)

## Возможности

- Адаптивная вёрстка (mobile-first): корректно от 375px до десктопа
- Форма записи с валидацией и реальной отправкой заявки на почту (Web3Forms)
- SEO из коробки: серверный рендер (SSG), метатеги, Open Graph
- Доступность: семантика, управление фокусом, контраст
- Секции: hero, услуги, преимущества, врачи, отзывы, FAQ, форма, контакты

## Качество

Lighthouse (десктоп): **Performance 100 · Accessibility 100 · Best Practices 100 · SEO 100**

## Стек

Next.js (App Router), TypeScript, Tailwind CSS, Web3Forms. Деплой на Vercel.

## Запуск

```bash
npm install
cp .env.local.example .env.local   # вписать NEXT_PUBLIC_WEB3FORMS_KEY
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000).

## Сборка

```bash
npm run build
```
