import { z } from 'zod';

export const idParam = z.string().regex(/^[1-9]\d*$/).transform(Number).pipe(
  z.number().int().max(2147483647),
);

export const directoryData = z.object({
  name: z.string().trim().min(1, 'Введите название.').max(100, 'Название слишком длинное.'),
  description: z.string().trim().min(1, 'Введите описание.').max(3000, 'Описание слишком длинное.'),
});

export const productData = directoryData.extend({
  specifications: z.string().trim().max(2000, 'Характеристики слишком длинные.').default(''),
  price: z.number({ error: 'Введите цену числом.' }).int('Цена должна быть целой.')
    .min(1, 'Цена должна быть больше нуля.').max(10_000_000, 'Цена слишком велика.'),
  inStock: z.boolean({ error: 'Укажите наличие товара.' }),
  imageUrl: z.string().trim().max(500, 'Ссылка слишком длинная.').refine((value) => {
    if (!value || /^\/products\/[\w-]+\.(webp|png|jpe?g)$/i.test(value)) return true;
    return URL.canParse(value) && new URL(value).protocol === 'https:';
  }, 'Введите HTTPS-ссылку на изображение.').default(''),
  categoryId: z.number().int().positive('Выберите категорию.').max(2147483647),
  brandId: z.number().int().positive('Выберите бренд.').max(2147483647),
});
