import { faq } from "@/lib/content";
import { Section, SectionHeading } from "@/components/ui/Section";

export function Faq() {
  return (
    <Section id="faq" background="paper">
      <SectionHeading
        eyebrow="Вопросы"
        title="Частые вопросы"
        description="Собрали то, что чаще всего спрашивают перед первым визитом."
      />

      <div className="mx-auto mt-12 max-w-3xl divide-y divide-brand-100 rounded-2xl bg-paper-soft ring-1 ring-brand-100">
        {faq.map((item) => (
          <details key={item.question} className="group px-6">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-display text-lg font-semibold text-ink transition-colors hover:text-brand-700">
              {item.question}
              <svg
                viewBox="0 0 20 20"
                className="h-5 w-5 shrink-0 text-brand-600 transition-transform group-open:rotate-45"
                fill="none"
                aria-hidden
              >
                <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </summary>
            <p className="pb-5 text-base leading-relaxed text-ink-soft">{item.answer}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
