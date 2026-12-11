import type { ReactNode } from "react";
import { twMerge } from "tailwind-merge";

type FormFieldProps = {
  label?: string | ReactNode;
  error?: string;
  htmlFor: string;
  hint?: string;
  children: React.ReactNode;
  className?: string;
};

export default function FormField({
  label,
  error,
  htmlFor,
  hint,
  children,
  className,
}: FormFieldProps) {
  return (
    <div
      className={twMerge(
        "flex flex-col gap-1.5 text-[11px] font-bold",
        className,
      )}
    >
      {label && (
        <label htmlFor={htmlFor} className="text-ink-600">
          {label}
        </label>
      )}
      {children}
      {error ? (
        <p className="text-sm text-error">{error}</p>
      ) : (
        <p className="text-[11px] font-normal text-ink-200">{hint}</p>
      )}
    </div>
  );
}
