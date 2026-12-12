export function StockStatus({ inStock }) {
  return <span className={inStock ? 'stock stock-available' : 'stock'}>{inStock ? 'В наличии' : 'Нет в наличии'}</span>;
}
