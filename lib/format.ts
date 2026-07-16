const rublesFormatter = new Intl.NumberFormat("ru-RU");

/** Форматирует цену как «от 3 500 ₽». */
export function formatPriceFrom(amount: number): string {
  return `от ${rublesFormatter.format(amount)} ₽`;
}
