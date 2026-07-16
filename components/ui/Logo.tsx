import { clinic } from "@/lib/content";

/** Текстовый логотип клиники с фирменной «каплей». */
export function Logo() {
  return (
    <span className="inline-flex items-center gap-2 font-display text-xl font-bold text-ink">
      <svg viewBox="0 0 24 24" className="h-7 w-7 text-brand-600" aria-hidden>
        <path
          d="M12 2c3.5 4 7 6.5 7 11a7 7 0 1 1-14 0c0-4.5 3.5-7 7-11Z"
          fill="currentColor"
        />
      </svg>
      {clinic.name}
    </span>
  );
}
