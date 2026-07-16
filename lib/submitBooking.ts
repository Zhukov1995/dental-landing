const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

export type BookingRequest = {
  name: string;
  phone: string;
  service: string;
  message: string;
};

/**
 * Отправляет заявку на запись через Web3Forms.
 * Бросает ошибку, если ключ не настроен или сервис ответил неуспехом.
 */
export async function submitBooking(request: BookingRequest): Promise<void> {
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
  if (!accessKey) {
    throw new Error("Форма не настроена: отсутствует ключ доступа.");
  }

  const response = await fetch(WEB3FORMS_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: accessKey,
      // Уникальная тема (имя + услуга) — сразу видно суть заявки
      // и письма не схлопываются почтой в спам-цепочку.
      subject: `Заявка: ${request.name} — ${request.service}`,
      from_name: "Дентал Студио",
      name: request.name,
      phone: request.phone,
      service: request.service,
      message: request.message,
    }),
  });

  const result = (await response.json()) as { success: boolean };
  if (!result.success) {
    throw new Error("Не удалось отправить заявку.");
  }
}
