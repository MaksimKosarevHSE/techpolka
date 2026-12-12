import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { ProductPhoto } from '../../../components/ProductCard.jsx';
import { LoadError } from '../../../shared/States.jsx';
import { StockStatus } from '../../../shared/StockStatus.jsx';
import { api } from '../../../lib/api.js';
import { formatPrice } from '../../../shared/format.js';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Товар' };

export default async function ProductPage({ params }) {
  const { id } = await params;
  if (!/^[1-9]\d*$/.test(id) || Number(id) > 2147483647) notFound();

  let product;
  try {
    product = await api(`/products/${id}`);
  } catch (error) {
    if (error.status === 404) notFound();
  }

  return (
    <div className="page">
      <Link className="back-link" href="/" prefetch={false}><ArrowLeft size={17} aria-hidden="true" /> В каталог</Link>
      {product ? (
        <article className="product-detail">
          <ProductPhoto product={product} large />
          <div className="product-detail-info">
            <div className="detail-tags">
              <Link className="chip" href={`/?category=${product.categoryId}#catalog`} prefetch={false}>{product.category.name}</Link>
              <Link className="chip" href={`/?brand=${product.brandId}#catalog`} prefetch={false}>{product.brand.name}</Link>
            </div>
            <h1>{product.name}</h1>
            <div className="detail-price">
              <strong>{formatPrice(product.price)}</strong>
              <StockStatus inStock={product.inStock} />
            </div>
            <p className="long-text">{product.description}</p>
            {product.specifications && (
              <section className="specifications">
                <h2>Характеристики</h2>
                <ul>
                  {product.specifications.split('\n').map((line) => line.trim()).filter(Boolean).map((line, index) => (
                    <li key={index}>{line}</li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </article>
      ) : <LoadError />}
    </div>
  );
}
