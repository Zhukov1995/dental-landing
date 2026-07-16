// Весь контент лендинга в одном месте.
// Клиника, врачи и отзывы вымышлены — это демо-проект для портфолио.

export type Service = {
  id: string;
  title: string;
  description: string;
  priceFrom: number;
  icon: ServiceIcon;
};

export type ServiceIcon =
  | "tooth"
  | "implant"
  | "sparkle"
  | "whitening"
  | "braces"
  | "child";

export type Advantage = {
  title: string;
  description: string;
  icon: AdvantageIcon;
};

export type AdvantageIcon = "equipment" | "guarantee" | "painless" | "finance";

export type Doctor = {
  name: string;
  specialty: string;
  experienceYears: number;
  photo: string;
};

export type Testimonial = {
  name: string;
  text: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type Social = {
  label: string;
  href: string;
};

export type Clinic = {
  name: string;
  phone: string;
  phoneHref: string;
  address: string;
  hours: string;
  socials: Social[];
};

export type HeroStat = {
  value: string;
  label: string;
};

export const heroStats: HeroStat[] = [
  { value: "15 лет", label: "заботимся о ваших улыбках" },
  { value: "12 000+", label: "довольных пациентов" },
  { value: "4,9", label: "средняя оценка клиники" },
];

export const clinic: Clinic = {
  name: "Дентал Студио",
  phone: "+7 (495) 120-45-67",
  phoneHref: "tel:+74951204567",
  address: "Москва, ул. Пресненская наб., 12",
  hours: "Ежедневно с 9:00 до 21:00",
  socials: [
    { label: "Telegram", href: "#" },
    { label: "ВКонтакте", href: "#" },
    { label: "WhatsApp", href: "#" },
  ],
};

export const services: Service[] = [
  {
    id: "therapy",
    title: "Лечение зубов",
    description:
      "Лечим кариес и его осложнения под микроскопом. Ставим пломбы, которые не отличить от собственного зуба.",
    priceFrom: 3500,
    icon: "tooth",
  },
  {
    id: "implantation",
    title: "Имплантация",
    description:
      "Восстанавливаем один зуб или весь ряд имплантами премиум-систем. Гарантия на импланты — пожизненная.",
    priceFrom: 32000,
    icon: "implant",
  },
  {
    id: "hygiene",
    title: "Гигиена и чистка",
    description:
      "Профессиональная чистка Air Flow и ультразвуком. Убираем налёт и камень, возвращаем зубам естественный цвет.",
    priceFrom: 4900,
    icon: "sparkle",
  },
  {
    id: "whitening",
    title: "Отбеливание",
    description:
      "Осветляем эмаль на 4–8 тонов за один визит по технологии ZOOM. Бережно к эмали, заметный результат сразу.",
    priceFrom: 18000,
    icon: "whitening",
  },
  {
    id: "orthodontics",
    title: "Ортодонтия",
    description:
      "Исправляем прикус брекетами и элайнерами. Составляем план лечения с 3D-моделью будущей улыбки.",
    priceFrom: 25000,
    icon: "braces",
  },
  {
    id: "pediatric",
    title: "Детская стоматология",
    description:
      "Лечим без страха и слёз. Детский врач найдёт подход к ребёнку и превратит визит в спокойную процедуру.",
    priceFrom: 2500,
    icon: "child",
  },
];

export const advantages: Advantage[] = [
  {
    title: "Современное оборудование",
    description:
      "Микроскопы, 3D-томограф и цифровые сканеры вместо слепков. Точная диагностика с первого приёма.",
    icon: "equipment",
  },
  {
    title: "Гарантия на работу",
    description:
      "Даём официальную гарантию на лечение и протезирование. Все условия закрепляем в договоре.",
    icon: "guarantee",
  },
  {
    title: "Лечение без боли",
    description:
      "Подбираем анестезию индивидуально. Есть лечение во сне (седация) для тревожных пациентов.",
    icon: "painless",
  },
  {
    title: "Рассрочка 0%",
    description:
      "Дорогое лечение можно разбить на части без переплат. Оформляем рассрочку прямо в клинике.",
    icon: "finance",
  },
];

export const doctors: Doctor[] = [
  {
    name: "Анна Верещагина",
    specialty: "Терапевт, стоматолог-гигиенист",
    experienceYears: 12,
    photo: "/doctors/doctor-1.svg",
  },
  {
    name: "Игорь Соколов",
    specialty: "Хирург-имплантолог",
    experienceYears: 17,
    photo: "/doctors/doctor-2.svg",
  },
  {
    name: "Мария Кольцова",
    specialty: "Ортодонт",
    experienceYears: 9,
    photo: "/doctors/doctor-3.svg",
  },
];

export const testimonials: Testimonial[] = [
  {
    name: "Екатерина П.",
    text: "Годами боялась стоматологов, а здесь впервые не почувствовала боли. Врач всё объяснила, показала снимки. Теперь вожу сюда всю семью.",
  },
  {
    name: "Дмитрий Р.",
    text: "Ставил два импланта. Всё чётко: сроки не сдвинули, гарантию оформили договором. Через неделю уже забыл, что была операция.",
  },
  {
    name: "Ольга М.",
    text: "Делала чистку и отбеливание перед свадьбой. Результат превзошёл ожидания, улыбка на фото идеальная. Спасибо за деликатность!",
  },
  {
    name: "Артём К.",
    text: "Привёл сына 6 лет — обычно это слёзы и уговоры. Здесь ребёнок вышел довольный и просил прийти ещё. Отдельное спасибо детскому врачу.",
  },
  {
    name: "Наталья В.",
    text: "Понравилось, что предложили рассрочку на лечение прикуса. Не пришлось откладывать. Ведут аккуратно, каждый визит по записи — без ожиданий.",
  },
];

export const faq: FaqItem[] = [
  {
    question: "Нужно ли записываться заранее?",
    answer:
      "Да, мы работаем по записи, чтобы вам не пришлось ждать в очереди. Оставьте заявку на сайте или позвоните — подберём удобное время в день обращения.",
  },
  {
    question: "Больно ли лечить зубы?",
    answer:
      "Мы подбираем анестезию индивидуально, а для тревожных пациентов доступно лечение во сне (седация). Большинство процедур проходит абсолютно комфортно.",
  },
  {
    question: "Даёте ли вы гарантию на лечение?",
    answer:
      "Да, на все виды лечения и протезирование мы даём официальную гарантию, а условия закрепляем в договоре. На импланты премиум-систем гарантия пожизненная.",
  },
  {
    question: "Можно ли оплатить лечение в рассрочку?",
    answer:
      "Да, дорогостоящее лечение можно разбить на части без переплат. Рассрочку оформляем прямо в клинике, первый взнос не требуется.",
  },
  {
    question: "Принимаете ли вы детей?",
    answer:
      "Конечно. У нас есть детский стоматолог, который умеет найти подход к ребёнку. Первый визит обычно знакомительный — без лечения, чтобы малыш освоился.",
  },
  {
    question: "Как проходит первый приём?",
    answer:
      "Врач проведёт осмотр, при необходимости сделает 3D-снимок и составит план лечения с понятными ценами. Вы получите ответы на все вопросы до начала лечения.",
  },
];
