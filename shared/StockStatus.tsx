export function StockStatus({ inStock }: { inStock: boolean }) {
  return <span className={inStock ? 'stock stock-available' : 'stock'}>{inStock ? 'В наличии' : 'Нет в наличии'}</span>;
}
