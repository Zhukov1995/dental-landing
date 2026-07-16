import { services } from "@/lib/content";
import { formatPriceFrom } from "@/lib/format";
import { Section, SectionHeading } from "@/components/ui/Section";
import { ServiceGlyph } from "@/components/Icons";

export function Services() {
  return (
    <Section id="services" background="paper">
      <SectionHeading
        eyebrow="Услуги"
        title="Всё для здоровья ваших зубов"
        description="От профилактики до сложной имплантации — полный спектр лечения в одной клинике."
      />

      <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <li
            key={service.id}
            className="group flex flex-col rounded-2xl bg-paper-soft p-6 ring-1 ring-brand-100 transition-shadow hover:shadow-md"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-700 transition-colors group-hover:bg-brand-600 group-hover:text-paper">
              <ServiceGlyph name={service.icon} className="h-6 w-6" />
            </span>

            <h3 className="mt-5 font-display text-xl font-semibold text-ink">
              {service.title}
            </h3>
            <p className="mt-2 flex-1 text-base leading-relaxed text-ink-soft">
              {service.description}
            </p>
            <p className="mt-5 font-display text-lg font-bold text-brand-700">
              {formatPriceFrom(service.priceFrom)}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
