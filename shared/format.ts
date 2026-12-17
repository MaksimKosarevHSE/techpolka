const priceFormatter = new Intl.NumberFormat('ru-RU');

export function formatPrice(price: number) {
  return `${priceFormatter.format(price)} ₽`;
}
