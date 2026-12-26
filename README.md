# Бесплатные материалы Александра Унгуренко

**[Вайб-кодинг с нуля](https://free.ungurenko.ru/) · [База промптов для эксперта](https://free.ungurenko.ru/expert)**

На сайте можно выбрать задачу, посмотреть пример и скопировать готовый промпт. Саму задачу выполняет ИИ в чате, куда ты вставишь текст.

## 🧭 Какой ссылкой поделиться

| Что нужно человеку | Куда отправить |
| --- | --- |
| Собрать первый проект | [Выбрать из шести примеров](https://free.ungurenko.ru/#projects) — лендинг, калькулятор, квиз, генератор идей, трекер или Telegram-бот |
| Сразу открыть конкретный промпт | [Калькулятор стоимости](https://free.ungurenko.ru/#calculator) или [бот для заявок](https://free.ungurenko.ru/#telegram-bot). Для других проектов открой промпт и скопируй адрес из браузера |
| Улучшить результат | [Пять промптов для доработки](https://free.ungurenko.ru/#improvement-prompts-title). Отправляй их по одному в тот же чат |
| Подготовить пост, ответ клиенту или ИИ-помощника | [30 промптов в пяти разделах](https://free.ungurenko.ru/expert). Можно дать ссылку прямо на вкладку [«Заявки и клиенты»](https://free.ungurenko.ru/expert#zayavki) |
| Посмотреть программу ВАЙБС | [Пять шагов курса](https://free.ungurenko.ru/#vibes-course) |

## ✏️ Как обновить материалы

Текст можно поручить Codex или Claude Code. Укажи ссылку, нужный фрагмент и ожидаемый результат.

> На странице /expert в разделе «Заявки и клиенты» обнови промпт № 12 «Ответ на „дорого“». Добавь вариант ответа без скидки. Сохрани номер и ссылку на раздел. Проверь, что новый текст попадает в буфер обмена, и покажи разницу до публикации.

Посещаемость смотри в [Cloudflare](https://dash.cloudflare.com/) → **Web Analytics** → **free.ungurenko.ru**. В **Paths** сравнивай `/` и `/expert`, в **Referrers** смотри источники переходов. Часть адреса после `#` выбирает проект или вкладку внутри страницы.

## 🛠️ Локальный запуск

Для разработки подойдёт Node.js 22 с npm. Эту версию используют [проверки GitHub](.github/workflows/ci.yml) и [Docker](Dockerfile). Ключи ИИ и база данных для запуска не нужны.

В корне свежей копии выполни одну команду.

```bash
npm ci && npm run dev
```

Открой [главную](http://localhost:3000/) и [базу эксперта](http://localhost:3000/expert). Для повторного запуска достаточно `npm run dev`. Если порт занят, возьми адрес из терминала.

## 🗺️ Карта проекта для Codex и Claude Code

Начни с [AGENTS.md](AGENTS.md) и нужного раздела `node_modules/next/dist/docs/01-app/` после установки зависимостей. Проект использует Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4 и CSS-модули. Путь `@/` ведёт в `src/`.

Состав главной определяет [src/app/page.tsx](src/app/page.tsx). В файлах есть несколько вариантов одних и тех же блоков. Перед правкой проверь, какой компонент страница действительно выводит.

| Задача | Где менять |
| --- | --- |
| Первый экран и случайный выбор | [Hero.tsx](src/components/Hero.tsx) |
| Тексты шести проектов, инструкции и сервисы | `projects`, `pageCopy`, `services` в [leadmagnet.ts](src/content/leadmagnet.ts) |
| Выбор проекта, интерактивный пример и окно промпта | [ConsolePicker](src/components/catalog/Catalog.tsx) → [Result](src/components/showcase/Examples.tsx) → [ProjectGallery](src/components/leadmagnet/ProjectGallery.tsx) |
| Пять промптов для доработки | `improvementPrompts` в [leadmagnet.ts](src/content/leadmagnet.ts) и клавиши [KeyPanel](src/components/refinement/Refinement.tsx) |
| Цена, кнопка и программа ВАЙБС | `promoBanner.launch` и `promoBanner.url` в [site.ts](src/config/site.ts), шаги `route` в [LaunchCourse](src/components/course/Course.tsx) |
| YouTube, бот с идеями и Telegram-канал | Адреса в `socials` в [site.ts](src/config/site.ts), подписи в [CartridgeLinks](src/components/more/MoreLinks.tsx) |
| База эксперта | [Тексты](src/content/expert-base.md) → [разбор Markdown](src/content/expertBase.ts) → [страница](src/app/expert/page.tsx) → [вкладки и копирование](src/components/expert/ExpertPrompts.tsx) |
| Копирование на обеих страницах | [copy.ts](src/lib/copy.ts) |
| Домен, автор, превью и аналитика | [site.ts](src/config/site.ts), [layout.tsx](src/app/layout.tsx) и [social-preview.png](public/social-preview.png). У `/expert` свои заголовок и описание |

### Что сохранить при правках

- **Ссылки на проекты.** Значение `projects[].id` открывает окно по адресу вида `/#calculator`. Для нового проекта проверь также `labels` в каталоге, [значок](src/components/hero/Common.tsx), пример и [тесты контента](src/content/leadmagnet.test.ts).
- **Формат базы эксперта.** Раздел начинается с `##`, карточка с `### 12. Название`. Обязательны строка `Когда нужен:` и текст в блоке из трёх обратных кавычек. Строка `Как использовать:` необязательна. Отдельная строка `---` завершает разбор. При переименовании раздела обнови `SECTION_IDS`, сохрани его адрес и проверь [тест базы](src/content/expertBase.test.ts).
- **Количество промптов.** При добавлении или удалении карточек сверь числа в текстах, описаниях страниц и тестах. Сейчас на главной 6 стартовых и 5 для доработки, на `/expert` ещё 30.
- **Статическая сборка.** [Next.js](next.config.ts) создаёт готовые файлы в `out/`. Правь исходники. Папки `.next/`, `out/` и файл `next-env.d.ts` создаёт Next.js.

## ✅ Как проверить изменения

Запусти проверки в том же порядке, что и на GitHub.

```bash
npm run typecheck && npm run lint && npm test && npm run build
```

Для сборки нужен доступ к Google Fonts. После сборки проверь `out/index.html` и `out/expert.html`. Команда `npm start` вызывает `next start`, который несовместим со статическим экспортом.

Для изменений интерфейса пройди затронутый сценарий на телефоне и компьютере.

- На [главной](http://localhost:3000/#projects) выбери калькулятор, измени параметры примера и открой промпт. Скопируй его, вставь в текстовый редактор и закрой окно клавишей Esc. Проверь [прямую ссылку](http://localhost:3000/#calculator) после перезагрузки.
- В блоке доработки переключи клавишу и сверь скопированный текст с выбранным шагом.
- Открой [«Заявки и клиенты»](http://localhost:3000/expert#zayavki), раскрой промпт № 12 и проверь копирование. Переключи вкладку и обнови страницу. Выбор должен сохраниться в адресе.

## 🚀 Публикация и диагностика

Отправка в `main` может запустить публикацию на Railway. [Dockerfile](Dockerfile) собирает сайт, [Caddy](Caddyfile) раздаёт `out/` и отвечает `ok` на [запрос проверки сервера](https://free.ungurenko.ru/health). Старый адрес `free-materials.vercel.app` перенаправляется на основной домен через [vercel.json](vercel.json).

После публикации проверь обе страницы, загрузку стилей и работу кнопок. Если страница открывается без оформления или зависает, используй [инструкцию по Railway и Cloudflare](docs/RAILWAY-CLOUDFLARE-RUNBOOK.md). [Скрипт диагностики](scripts/check-production-sites.mjs) проверяет сразу три сайта Александра.

---

Материалы можно применять в своих проектах и делиться ссылками с коллегами.
