// Пункты якорной навигации — используются в Header и Footer.

export type NavLink = {
  label: string;
  href: string;
};

export const navLinks: NavLink[] = [
  { label: "Услуги", href: "#services" },
  { label: "Врачи", href: "#doctors" },
  { label: "Отзывы", href: "#testimonials" },
  { label: "Вопросы", href: "#faq" },
];

export const bookingAnchor = "#booking";
