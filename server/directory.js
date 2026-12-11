import { Router } from 'express';
import { directoryData, idParam } from './validation.js';

// У брендов и категорий одинаковые поля и операции.
export function directoryRouter(model) {
  const router = Router();

  router.get('/', async (req, res) => {
    const records = await model.findMany({ orderBy: { name: 'asc' } });
    res.json(records);
  });

  router.get('/:id', async (req, res) => {
    const id = idParam.parse(req.params.id);
    const record = await model.findUnique({ where: { id } });
    if (!record) return res.status(404).json({ error: 'Запись не найдена.' });
    res.json(record);
  });

  router.post('/', async (req, res) => {
    const data = directoryData.parse(req.body);
    res.status(201).json(await model.create({ data }));
  });

  router.put('/:id', async (req, res) => {
    const id = idParam.parse(req.params.id);
    const data = directoryData.parse(req.body);
    res.json(await model.update({ where: { id }, data }));
  });

  return router;
}
