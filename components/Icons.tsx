import type { ServiceIcon, AdvantageIcon } from "@/lib/content";

type IconProps = { className?: string };
type IconComponent = (props: IconProps) => React.ReactElement;

const defaultIconClass = "h-full w-full";

// Услуги
function ToothIcon({ className = defaultIconClass }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M12 3c-2 0-3-1-5-1S3 4 3 8c0 5 2 7 3 10 .6 1.7 2 1.5 2.4-.2.3-1.4.7-3.3 1.6-3.3s1.3 1.9 1.6 3.3c.4 1.7 1.8 1.9 2.4.2 1-3 3-5 3-10 0-4-2-6-4-6s-3 1-5 1Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ImplantIcon({ className = defaultIconClass }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M12 2v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M8 5h8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path
        d="M9 9h6l-.7 4H9.7L9 9Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M10 13l-.6 8M14 13l.6 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function SparkleIcon({ className = defaultIconClass }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M18 15l.7 2 2 .7-2 .7L18 21l-.7-2-2-.7 2-.7.7-2Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}

function WhiteningIcon({ className = defaultIconClass }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M12 4c-1.7 0-2.5-.8-4-.8S5 4.5 5 7.5c0 4 1.6 5.5 2.4 8 .5 1.4 1.6 1.2 2-.2.2-1.1.5-2.6 1.3-2.6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M15 5l1 2 2 1-2 1-1 2-1-2-2-1 2-1 1-2Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}

function BracesIcon({ className = defaultIconClass }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M4 9v6M20 9v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M4 12h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <rect x="7" y="9.5" width="2.5" height="5" rx="0.6" stroke="currentColor" strokeWidth="1.4" />
      <rect x="11" y="9.5" width="2.5" height="5" rx="0.6" stroke="currentColor" strokeWidth="1.4" />
      <rect x="15" y="9.5" width="2.5" height="5" rx="0.6" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function ChildIcon({ className = defaultIconClass }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <circle cx="12" cy="8" r="3.2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M6 20c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

// Преимущества
function EquipmentIcon({ className = defaultIconClass }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <circle cx="12" cy="9" r="4" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="9" r="1.4" stroke="currentColor" strokeWidth="1.4" />
      <path d="M12 13v5M9 21h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function GuaranteeIcon({ className = defaultIconClass }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M12 3l7 2.5v5.5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V5.5L12 3Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PainlessIcon({ className = defaultIconClass }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FinanceIcon({ className = defaultIconClass }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <rect x="3" y="6" width="18" height="12" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3 10h18" stroke="currentColor" strokeWidth="1.6" />
      <path d="M7 14h3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

const serviceIconByName: Record<ServiceIcon, IconComponent> = {
  tooth: ToothIcon,
  implant: ImplantIcon,
  sparkle: SparkleIcon,
  whitening: WhiteningIcon,
  braces: BracesIcon,
  child: ChildIcon,
};

const advantageIconByName: Record<AdvantageIcon, IconComponent> = {
  equipment: EquipmentIcon,
  guarantee: GuaranteeIcon,
  painless: PainlessIcon,
  finance: FinanceIcon,
};

export function ServiceGlyph({ name, className }: { name: ServiceIcon; className?: string }) {
  const Glyph = serviceIconByName[name];
  return <Glyph className={className} />;
}

export function AdvantageGlyph({ name, className }: { name: AdvantageIcon; className?: string }) {
  const Glyph = advantageIconByName[name];
  return <Glyph className={className} />;
}
