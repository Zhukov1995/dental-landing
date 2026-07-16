import Image from "next/image";
import { doctors } from "@/lib/content";
import { Section, SectionHeading } from "@/components/ui/Section";

/** Склоняет «год» по числу лет стажа. */
function formatExperience(years: number): string {
  const lastTwo = years % 100;
  const last = years % 10;
  if (lastTwo >= 11 && lastTwo <= 14) return `${years} лет опыта`;
  if (last === 1) return `${years} год опыта`;
  if (last >= 2 && last <= 4) return `${years} года опыта`;
  return `${years} лет опыта`;
}

export function Doctors() {
  return (
    <Section id="doctors" background="paper">
      <SectionHeading
        eyebrow="Врачи"
        title="Команда, которой доверяют"
        description="Специалисты с многолетним опытом, регулярным обучением и вниманием к каждому пациенту."
      />

      <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {doctors.map((doctor) => (
          <li
            key={doctor.name}
            className="overflow-hidden rounded-2xl bg-paper-soft ring-1 ring-brand-100"
          >
            <Image
              src={doctor.photo}
              alt={`${doctor.name} — ${doctor.specialty}`}
              width={320}
              height={320}
              className="aspect-square w-full object-cover"
            />
            <div className="p-6">
              <h3 className="font-display text-xl font-semibold text-ink">
                {doctor.name}
              </h3>
              <p className="mt-1 text-base text-ink-soft">{doctor.specialty}</p>
              <p className="mt-3 inline-flex rounded-full bg-brand-100 px-3 py-1 text-sm font-semibold text-brand-800">
                {formatExperience(doctor.experienceYears)}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
