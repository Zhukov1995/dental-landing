import { heroStats } from "@/lib/content";
import { bookingAnchor } from "@/lib/navigation";
import { ButtonLink } from "@/components/ui/Button";

const trustPoints = [
  "Лечение без боли",
  "Гарантия на работу",
  "Рассрочка 0%",
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-brand-50">
      {/* Фирменная органическая форма — визуальный акцент, скрыт от скринридеров */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 -top-24 h-[32rem] w-[32rem] rounded-full bg-brand-100 blur-2xl"
      />
      <div className="relative mx-auto grid w-full max-w-6xl gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-2 lg:items-center lg:gap-8 lg:px-10 lg:py-24">
        <div className="flex flex-col items-start gap-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-paper px-4 py-1.5 text-sm font-semibold text-brand-700 ring-1 ring-brand-200">
            <span className="h-2 w-2 rounded-full bg-accent" />
            Стоматология в центре города
          </span>

          <h1 className="font-display text-4xl font-bold leading-[1.1] text-ink sm:text-5xl lg:text-6xl">
            Здоровые зубы и уверенная улыбка без стресса
          </h1>

          <p className="max-w-xl text-lg leading-relaxed text-ink-soft">
            Лечим бережно и по честным ценам. Современное оборудование, врачи с опытом
            и внимание к каждому пациенту — от первого визита до результата.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={bookingAnchor}>Записаться на приём</ButtonLink>
            <ButtonLink href="#services" variant="secondary">
              Наши услуги
            </ButtonLink>
          </div>

          <ul className="flex flex-col gap-2 pt-2 sm:flex-row sm:flex-wrap sm:gap-x-6">
            {trustPoints.map((point) => (
              <li key={point} className="flex items-center gap-2 text-base text-ink">
                <svg viewBox="0 0 20 20" className="h-5 w-5 text-brand-600" aria-hidden>
                  <path
                    d="M5 10.5l3 3 7-7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-2xl bg-brand-100 shadow-lg ring-1 ring-brand-200/60">
            {/* Плейсхолдер визуала клиники (демо) */}
            <div className="flex aspect-[4/3] items-center justify-center">
              <svg viewBox="0 0 240 200" className="h-40 w-40 text-brand-400" aria-hidden>
                <path
                  d="M120 30c25 30 50 45 50 80a50 50 0 1 1-100 0c0-35 25-50 50-80Z"
                  fill="currentColor"
                />
              </svg>
            </div>
          </div>

          <dl className="mt-4 grid grid-cols-3 gap-3">
            {heroStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl bg-paper px-3 py-4 text-center shadow-sm ring-1 ring-brand-100"
              >
                <dt className="font-display text-2xl font-bold text-brand-700">
                  {stat.value}
                </dt>
                <dd className="mt-1 text-xs leading-snug text-ink-soft">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
