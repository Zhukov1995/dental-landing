import { clinic } from "@/lib/content";
import { navLinks } from "@/lib/navigation";
import { Logo } from "@/components/ui/Logo";

const currentYear = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr_1fr]">
          {/* Клиника и контакты */}
          <div className="flex flex-col gap-4">
            <span className="[&_span]:text-paper">
              <Logo />
            </span>
            <p className="max-w-sm text-brand-100">
              Современная стоматология с заботой о каждом пациенте. Лечим бережно,
              честно и с гарантией.
            </p>
            <div className="flex flex-col gap-1 text-brand-100">
              <a href={clinic.phoneHref} className="text-lg font-semibold text-paper hover:text-brand-300">
                {clinic.phone}
              </a>
              <span>{clinic.address}</span>
              <span>{clinic.hours}</span>
            </div>
          </div>

          {/* Навигация */}
          <nav aria-label="Навигация в подвале">
            <h2 className="font-display text-sm font-semibold uppercase tracking-widest text-brand-300">
              Разделы
            </h2>
            <ul className="mt-4 flex flex-col gap-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-brand-100 transition-colors hover:text-paper">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Соцсети и карта-плейсхолдер */}
          <div>
            <h2 className="font-display text-sm font-semibold uppercase tracking-widest text-brand-300">
              Мы на связи
            </h2>
            <ul className="mt-4 flex flex-col gap-2">
              {clinic.socials.map((social) => (
                <li key={social.label}>
                  <a href={social.href} className="text-brand-100 transition-colors hover:text-paper">
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
            <div
              className="mt-5 flex h-24 items-center justify-center rounded-xl bg-brand-900 text-sm text-brand-300"
              aria-label="Карта проезда (демонстрационный плейсхолдер)"
            >
              Карта проезда
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-brand-800 pt-6 text-sm text-brand-300 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {clinic.name}
          </p>
          <p>Демо-проект для портфолио. Клиника, врачи и отзывы вымышлены.</p>
        </div>
      </div>
    </footer>
  );
}
