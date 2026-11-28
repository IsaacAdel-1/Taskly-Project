import type { ComponentProps, ComponentType, SVGProps } from "react";
import { twMerge } from "tailwind-merge";

type Input = ComponentProps<"input"> & {
  label?: string;
  error?: string;
  icon?: ComponentType<SVGProps<SVGSVGElement>>;
  placeholder?: string;
  iconPosition?: "start" | "end";
  type?: string;
  className?: string;
};

export default function Input({
  label,
  error,
  icon: Icon,
  placeholder,
  iconPosition,
  type,
  className,
  ...props
}: Input) {
  const inputId = props.name;
  return (
    <div>
      {label && <label htmlFor={inputId}>{label}</label>}
      {Icon && iconPosition === "start" && <Icon />}
      <input
        placeholder={placeholder}
        className={twMerge("px-4", className)}
        type={type}
        {...props}
        id={inputId}
      />
      {Icon && iconPosition === "end" && <Icon />}
      {error && <p className="text-sm text-error">{error}</p>}
    </div>
  );
}
