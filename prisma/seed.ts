import { prisma } from '../server/db.js';

const categories = [
  { name: 'Ноутбуки', description: 'Портативные компьютеры для учёбы, работы и поездок.' },
  { name: 'Мониторы', description: 'Экраны для рабочего стола и домашнего компьютера.' },
  { name: 'Клавиатуры', description: 'Полноразмерные и компактные клавиатуры для повседневных задач.' },
  { name: 'Мыши', description: 'Проводные и беспроводные мыши для ноутбуков и ПК.' },
];

const brands = [
  { name: 'Aster', description: 'Мониторы для рабочего стола, от базовых до широкоформатных моделей.' },
  { name: 'Nordbyte', description: 'Ноутбуки для работы и учёбы.' },
  { name: 'Keyform', description: 'Клавиатуры и мыши для повседневной работы.' },
];

const products = [
  {
    name: 'Aster View 27', category: 'Мониторы', brand: 'Aster', price: 19990, inStock: true, image: 'view-27',
    description: '27-дюймовый монитор с матовым экраном для работы с текстом, таблицами и графикой.',
    specifications: 'Диагональ — 27″\nРазрешение — 2560 × 1440\nМатрица — IPS\nЧастота обновления — 75 Гц',
  },
  {
    name: 'Nordbyte WorkBook 15', category: 'Ноутбуки', brand: 'Nordbyte', price: 64990, inStock: true, image: 'workbook-15',
    description: 'Ноутбук с большим экраном для документов, видеозвонков и браузера.',
    specifications: 'Диагональ — 15,6″\nОперативная память — 16 ГБ\nНакопитель — SSD 512 ГБ\nВес — 1,7 кг',
  },
  {
    name: 'Keyform Keys 75', category: 'Клавиатуры', brand: 'Keyform', price: 6990, inStock: true, image: 'keys-75',
    description: 'Компактная механическая клавиатура со стрелками и отдельным рядом функциональных клавиш.',
    specifications: 'Формат — 75%\nПереключатели — линейные\nПодключение — USB-C',
  },
  {
    name: 'Keyform Flow', category: 'Мыши', brand: 'Keyform', price: 3490, inStock: true, image: 'flow-mouse',
    description: 'Беспроводная мышь с двумя боковыми кнопками и корпусом под правую руку.',
    specifications: 'Подключение — Bluetooth и USB-приёмник\nРазрешение сенсора — до 2400 DPI\nВес — 87 г',
  },
  {
    name: 'Nordbyte AirBook 14', category: 'Ноутбуки', brand: 'Nordbyte', price: 77990, inStock: false, image: 'airbook-14',
    description: 'Лёгкий ноутбук с 14-дюймовым экраном для работы в дороге и на учёбе.',
    specifications: 'Диагональ — 14″\nОперативная память — 16 ГБ\nНакопитель — SSD 1 ТБ\nВес — 1,3 кг',
  },
  {
    name: 'Aster Wide 34', category: 'Мониторы', brand: 'Aster', price: 38990, inStock: true, image: 'wide-34',
    description: 'Широкоформатный монитор, на котором удобно разместить несколько окон рядом.',
    specifications: 'Диагональ — 34″\nРазрешение — 3440 × 1440\nМатрица — VA\nЧастота обновления — 100 Гц',
  },
];

async function seed() {
  await prisma.$transaction(async (db) => {
    if (await db.product.count()) {
      console.log('В каталоге уже есть товары. Демоданные пропущены.');
      return;
    }

    const categoryIds = new Map<string, number>();
    const brandIds = new Map<string, number>();
    for (const data of categories) {
      const record = await db.category.upsert({ where: { name: data.name }, create: data, update: {} });
      categoryIds.set(record.name, record.id);
    }
    for (const data of brands) {
      const record = await db.brand.upsert({ where: { name: data.name }, create: data, update: {} });
      brandIds.set(record.name, record.id);
    }
    await db.product.createMany({
      data: products.map(({ category, brand, image, ...product }) => {
        const categoryId = categoryIds.get(category);
        const brandId = brandIds.get(brand);
        if (categoryId === undefined || brandId === undefined) {
          throw new Error('В демоданных не найдена категория или бренд.');
        }
        return { ...product, categoryId, brandId, imageUrl: `/products/${image}.webp` };
      }),
    });
    console.log('Демоданные добавлены.');
  });
}

try {
  await seed();
} finally {
  await prisma.$disconnect();
}
