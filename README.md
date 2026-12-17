# Техполка

Каталог компьютерной техники. В админке можно добавлять и редактировать товары, категории и бренды.

Витрина, админка и API написаны на TypeScript. `npm run typecheck` проверяет типы, `npm run build` собирает приложения и сервер в `dist/`.

## Запуск

Нужны Node.js 22 (от 22.12) или новее из LTS-ветки и Docker Compose.

```bash
cp .env.example .env
npm ci
docker compose up -d --wait db
npm run db:migrate
npm run db:seed
npm run build
npm start
```

`npm start` запускает витрину, админку и API. Если PostgreSQL работает отдельно, укажи его адрес в `DATABASE_URL` и пропусти `docker compose`.

Nginx запускается отдельно. Подключи `nginx/nginx.conf` внутри блока `http` своей конфигурации, например через `conf.d`.

- [Витрина](http://127.0.0.1:8080/) на Next.js
- [Админка](http://127.0.0.1:8080/admin/) на React и Vite
- [API](http://127.0.0.1:8080/api/products) на Express

Nginx принимает запросы на `8080` и передаёт их витрине на `3000`, админке на `5173` или API на `4000`.

## Структура

- `app/` — публичные страницы
- `admin/` — отдельное приложение для редактирования каталога
- `server/` — API для обоих приложений
- `prisma/` — схема PostgreSQL, миграции и демоданные
- `nginx/` — маршруты прокси
- `deploy/nginx/techpolka.conf` — конфиг для `nightbuild.ru`
