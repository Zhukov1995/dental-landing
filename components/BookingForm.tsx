"use client";

import { useState } from "react";
import { services } from "@/lib/content";
import { validateName, validatePhone } from "@/lib/validation";
import { submitBooking } from "@/lib/submitBooking";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Field, fieldControlClass } from "@/components/ui/Field";

type SubmitStatus = "idle" | "loading" | "success" | "error";

type FieldErrors = {
  name?: string;
  phone?: string;
};

const defaultServiceValue = services[0].title;

export function BookingForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(defaultServiceValue);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");

  const validate = (): boolean => {
    const nextErrors: FieldErrors = {
      name: validateName(name) ?? undefined,
      phone: validatePhone(phone) ?? undefined,
    };
    setErrors(nextErrors);
    return !nextErrors.name && !nextErrors.phone;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;

    setStatus("loading");
    try {
      await submitBooking({ name, phone, service, message });
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <Section id="booking" background="mint">
      <div className="mx-auto max-w-2xl">
        <SectionHeading
          eyebrow="Запись"
          title="Запишитесь на приём"
          description="Оставьте контакты — администратор перезвонит, подтвердит удобное время и ответит на вопросы."
        />

        {status === "success" ? (
          <div
            className="mt-10 rounded-2xl bg-paper p-8 text-center shadow-sm ring-1 ring-brand-100"
            role="status"
          >
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-100 text-brand-700">
              <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" aria-hidden>
                <path
                  d="M5 12.5l4 4 10-10"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <h3 className="mt-4 font-display text-2xl font-bold text-ink">
              Спасибо, заявка принята!
            </h3>
            <p className="mt-2 text-ink-soft">
              Мы перезвоним вам в ближайшее время, чтобы подтвердить запись.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-10 flex flex-col gap-5">
            <Field id="name" label="Ваше имя" error={errors.name}>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Как к вам обращаться"
                autoComplete="name"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "name-error" : undefined}
                className={fieldControlClass}
              />
            </Field>

            <Field id="phone" label="Телефон" error={errors.phone}>
              <input
                id="phone"
                type="tel"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                placeholder="+7 (___) ___-__-__"
                autoComplete="tel"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? "phone-error" : undefined}
                className={fieldControlClass}
              />
            </Field>

            <Field id="service" label="Услуга">
              <select
                id="service"
                value={service}
                onChange={(event) => setService(event.target.value)}
                className={fieldControlClass}
              >
                {services.map((option) => (
                  <option key={option.id} value={option.title}>
                    {option.title}
                  </option>
                ))}
              </select>
            </Field>

            <Field id="message" label="Комментарий (необязательно)">
              <textarea
                id="message"
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                rows={3}
                placeholder="Опишите, что вас беспокоит"
                className={`${fieldControlClass} resize-y`}
              />
            </Field>

            {status === "error" && (
              <p className="text-sm text-red-600" role="alert">
                Не удалось отправить заявку. Попробуйте ещё раз или позвоните нам.
              </p>
            )}

            <Button type="submit" disabled={status === "loading"} className="w-full">
              {status === "loading" ? "Отправляем…" : "Отправить заявку"}
            </Button>

            <p className="text-center text-sm text-ink-soft">
              Нажимая кнопку, вы соглашаетесь на обработку персональных данных.
            </p>
          </form>
        )}
      </div>
    </Section>
  );
}
