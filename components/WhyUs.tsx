import { advantages } from "@/lib/content";
import { Section, SectionHeading } from "@/components/ui/Section";
import { AdvantageGlyph } from "@/components/Icons";

export function WhyUs() {
  return (
    <Section background="mint">
      <SectionHeading
        eyebrow="Почему мы"
        title="Причины доверить нам свою улыбку"
        description="Мы убираем главные страхи пациентов: боль, неопределённость с ценой и качеством."
      />

      <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {advantages.map((advantage) => (
          <li
            key={advantage.title}
            className="flex flex-col rounded-2xl bg-paper p-6 shadow-sm ring-1 ring-brand-100"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
              <AdvantageGlyph name={advantage.icon} className="h-6 w-6" />
            </span>
            <h3 className="mt-5 font-display text-lg font-semibold text-ink">
              {advantage.title}
            </h3>
            <p className="mt-2 text-base leading-relaxed text-ink-soft">
              {advantage.description}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
