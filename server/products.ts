import { Router } from 'express';
import { z } from 'zod';
import { prisma } from './db.js';
import { idParam, productData } from './validation.js';

export const products = Router();
const relations = { category: true, brand: true };
const filters = z.object({ categoryId: idParam.optional(), brandId: idParam.optional() });

products.get('/', async (req, res) => {
  const where = filters.parse(req.query);
  const records = await prisma.product.findMany({ where, include: relations, orderBy: { id: 'asc' } });
  res.json(records);
});

products.get('/:id', async (req, res) => {
  const id = idParam.parse(req.params.id);
  const product = await prisma.product.findUnique({ where: { id }, include: relations });
  if (!product) return res.status(404).json({ error: 'Товар не найден.' });
  res.json(product);
});

products.post('/', async (req, res) => {
  const data = productData.parse(req.body);
  const product = await prisma.product.create({ data, include: relations });
  res.status(201).json(product);
});

products.put('/:id', async (req, res) => {
  const id = idParam.parse(req.params.id);
  const data = productData.parse(req.body);
  const product = await prisma.product.update({ where: { id }, data, include: relations });
  res.json(product);
});
