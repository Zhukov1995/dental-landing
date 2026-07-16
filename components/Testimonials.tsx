import { testimonials } from "@/lib/content";
import { Section, SectionHeading } from "@/components/ui/Section";

/** Инициалы для аватара-заглушки из имени вида «Екатерина П.». */
function getInitials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export function Testimonials() {
  return (
    <Section id="testimonials" background="mint">
      <SectionHeading
        eyebrow="Отзывы"
        title="Что говорят наши пациенты"
        description="Реальный формат отзывов клиники. В демо-версии тексты вымышлены."
      />

      <ul className="mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 sm:grid sm:grid-cols-2 sm:overflow-visible lg:grid-cols-3">
        {testimonials.map((testimonial) => (
          <li
            key={testimonial.name}
            className="flex min-w-[85%] snap-start flex-col rounded-2xl bg-paper p-6 shadow-sm ring-1 ring-brand-100 sm:min-w-0"
          >
            <div className="flex items-center gap-1 text-accent" role="img" aria-label="Оценка 5 из 5">
              {Array.from({ length: 5 }).map((_, index) => (
                <svg key={index} viewBox="0 0 20 20" className="h-5 w-5" fill="currentColor" aria-hidden>
                  <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 15l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5Z" />
                </svg>
              ))}
            </div>

            <p className="mt-4 flex-1 text-base leading-relaxed text-ink">
              «{testimonial.text}»
            </p>

            <div className="mt-6 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-100 font-display text-sm font-bold text-brand-800">
                {getInitials(testimonial.name)}
              </span>
              <span className="font-semibold text-ink">{testimonial.name}</span>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
