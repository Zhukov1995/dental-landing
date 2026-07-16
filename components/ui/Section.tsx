import type { ReactNode } from "react";

type SectionBackground = "paper" | "soft" | "mint";

const backgroundClassName: Record<SectionBackground, string> = {
  paper: "bg-paper",
  soft: "bg-paper-soft",
  mint: "bg-brand-50",
};

type SectionProps = {
  id?: string;
  background?: SectionBackground;
  className?: string;
  children: ReactNode;
};

/** Обёртка секции: единые вертикальные отступы и горизонтальные поля контента. */
export function Section({
  id,
  background = "paper",
  className = "",
  children,
}: SectionProps) {
  return (
    <section id={id} className={`${backgroundClassName[background]} ${className}`}>
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        {children}
      </div>
    </section>
  );
}

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

/** Заголовок секции: эйбрау + крупный заголовок + опциональное описание. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: SectionHeadingProps) {
  const alignmentClassName =
    align === "center" ? "mx-auto text-center items-center" : "text-left items-start";

  return (
    <div className={`flex max-w-2xl flex-col gap-4 ${alignmentClassName}`}>
      {eyebrow && (
        <span className="text-sm font-semibold uppercase tracking-widest text-brand-700">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="text-lg leading-relaxed text-ink-soft">{description}</p>
      )}
    </div>
  );
}
