import type { ReactNode } from "react";

type FieldProps = {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
};

/** Обёртка поля формы: подпись, слот для контрола и сообщение об ошибке. */
export function Field({ id, label, error, children }: FieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-ink">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-sm text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

const controlBaseClass =
  "w-full rounded-xl border border-brand-200 bg-paper px-4 py-3 text-base text-ink placeholder:text-ink-soft/60 transition-colors focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200";

export const fieldControlClass = controlBaseClass;
