const priceFormatter = new Intl.NumberFormat('ru-RU');

export function formatPrice(price) {
  return `${priceFormatter.format(price)} ₽`;
}
