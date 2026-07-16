const MIN_NAME_LENGTH = 2;
const REQUIRED_PHONE_DIGITS = 11;

/** Проверяет имя. Возвращает текст ошибки или null, если значение корректно. */
export function validateName(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return "Введите имя";
  if (trimmed.length < MIN_NAME_LENGTH) return "Имя слишком короткое";
  return null;
}

/** Проверяет телефон по количеству цифр. Возвращает текст ошибки или null. */
export function validatePhone(value: string): string | null {
  const digits = value.replace(/\D/g, "");
  if (!digits) return "Введите телефон";
  if (digits.length < REQUIRED_PHONE_DIGITS) return "Введите корректный телефон";
  return null;
}
