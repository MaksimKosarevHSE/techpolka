import Link from 'next/link';
import { ArrowUpRight, ImageOff } from 'lucide-react';
import { formatPrice } from '../shared/format';
import { StockStatus } from '../shared/StockStatus';
import type { Product } from '../shared/catalog';

export function ProductPhoto({ product, large = false }: { product: Product; large?: boolean }) {
  return (
    <div className={`product-photo${large ? ' product-photo-large' : ''}`}>
      {product.imageUrl
        ? <img src={product.imageUrl} alt={product.name} loading={large ? 'eager' : 'lazy'} />
        : <span className="photo-placeholder"><ImageOff size={28} aria-hidden="true" /> Без фото</span>}
    </div>
  );
}

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="product-card">
      <Link href={`/products/${product.id}`} prefetch={false} aria-label={`Подробнее о ${product.name}`}>
        <ProductPhoto product={product} />
        <div className="product-card-info">
          <div className="product-meta">
            <span>{product.category.name}</span>
            <StockStatus inStock={product.inStock} />
          </div>
          <h3>{product.name}</h3>
          <div className="product-card-bottom">
            <strong>{formatPrice(product.price)}</strong>
            <span className="card-arrow"><ArrowUpRight size={19} aria-hidden="true" /></span>
          </div>
        </div>
      </Link>
    </article>
  );
}
