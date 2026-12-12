import Link from 'next/link';
import { ArrowDown, SlidersHorizontal, X } from 'lucide-react';
import ProductCard from '../components/ProductCard.jsx';
import { EmptyState, LoadError } from '../shared/States.jsx';
import { api } from '../lib/api.js';

export const dynamic = 'force-dynamic';

function catalogLink(category, brand) {
  const query = new URLSearchParams();
  if (category) query.set('category', category);
  if (brand) query.set('brand', brand);
  const search = query.toString();
  return `/${search ? `?${search}` : ''}#catalog`;
}

async function getCatalog(searchParams) {
  const [categories, brands] = await Promise.all([api('/categories'), api('/brands')]);
  const category = categories.find((item) => String(item.id) === searchParams.category);
  const brand = brands.find((item) => String(item.id) === searchParams.brand);
  const filters = new URLSearchParams();
  if (category) filters.set('categoryId', category.id);
  if (brand) filters.set('brandId', brand.id);
  const products = await api(`/products?${filters}`);
  return { categories, products, category, brand };
}

function Catalog({ catalog }) {
  const { categories, products, category, brand } = catalog;
  return (
    <>
      <nav className="filters" aria-label="Фильтр по категории">
        <SlidersHorizontal className="filter-icon" size={19} aria-hidden="true" />
        <Link className={`chip${category ? '' : ' chip-active'}`} href={catalogLink(null, brand?.id)}
          aria-current={category ? undefined : 'true'} prefetch={false}>Все товары</Link>
        {categories.map((item) => (
          <Link className={`chip${category?.id === item.id ? ' chip-active' : ''}`} key={item.id}
            aria-current={category?.id === item.id ? 'true' : undefined}
            href={catalogLink(item.id, brand?.id)} prefetch={false}>
            {item.name}
          </Link>
        ))}
        {brand && (
          <Link className="chip chip-active" href={catalogLink(category?.id, null)} prefetch={false}
            aria-label={`Сбросить фильтр по бренду ${brand.name}`}>
            {brand.name} <X size={15} aria-hidden="true" />
          </Link>
        )}
      </nav>
      <div className="section-heading">
        <h2>{category?.name || 'Товары каталога'}</h2>
        <span className="muted">{`Найдено: ${products.length}`}</span>
      </div>
      {products.length > 0 ? (
        <div className="product-grid">
          {products.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      ) : (
        <EmptyState title={category || brand ? 'По этому фильтру товаров нет' : 'Товаров пока нет'}>
          {category || brand
            ? <Link className="button button-secondary" href="/#catalog" prefetch={false}>Показать все товары</Link>
            : <p>Новые товары появятся здесь после добавления в каталог.</p>}
        </EmptyState>
      )}
    </>
  );
}

export default async function CatalogPage({ searchParams }) {
  const catalog = await getCatalog(await searchParams).catch(() => null);
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <h1>Компьютерная<br />техника</h1>
          <p>Ноутбуки, мониторы и периферия<br className="desktop-break" /> для работы, учёбы и дома.</p>
          <a className="button button-light" href="#catalog">Смотреть каталог <ArrowDown size={17} aria-hidden="true" /></a>
        </div>
      </section>
      <section id="catalog" className="catalog">
        {catalog ? <Catalog catalog={catalog} /> : <LoadError />}
      </section>
    </>
  );
}
