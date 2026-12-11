import express from 'express';
import { ZodError } from 'zod';
import { prisma } from './db.js';
import { directoryRouter } from './directory.js';
import { products } from './products.js';

const app = express();
const port = Number(process.env.API_PORT || 4000);
app.disable('x-powered-by');
app.use('/api', (req, res, next) => {
  res.set('Cache-Control', 'no-store');
  next();
});
app.use(express.json({ limit: '32kb' }));
app.use('/api/products', products);
app.use('/api/categories', directoryRouter(prisma.category));
app.use('/api/brands', directoryRouter(prisma.brand));
app.use((req, res) => res.status(404).json({ error: 'Адрес не найден.' }));

app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);
  if (error instanceof ZodError) {
    const issue = error.issues[0];
    const message = /^[а-яё]/i.test(issue.message) ? issue.message : 'Проверьте поля и параметры запроса.';
    return res.status(400).json({ error: message });
  }
  if (error.code === 'P2002') return res.status(409).json({ error: 'Запись с таким названием уже есть.' });
  if (error.code === 'P2003') return res.status(400).json({ error: 'Категория или бренд не найдены.' });
  if (error.code === 'P2025') return res.status(404).json({ error: 'Запись не найдена.' });
  if (error.type === 'entity.parse.failed') return res.status(400).json({ error: 'Некорректный JSON.' });
  if (error.type === 'entity.too.large') return res.status(413).json({ error: 'Слишком большой запрос.' });

  console.error(error);
  res.status(500).json({ error: 'Сервер не смог обработать запрос.' });
});

app.listen(port, '127.0.0.1', () => {
  console.log(`API: http://127.0.0.1:${port}/api`);
});
