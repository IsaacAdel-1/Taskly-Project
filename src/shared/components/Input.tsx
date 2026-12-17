import type { ComponentProps, ComponentType, SVGProps } from "react";
import { twMerge } from "tailwind-merge";
import clsx from "clsx";

type Input = ComponentProps<"input"> & {
  error?: string;
  icon?: ComponentType<SVGProps<SVGSVGElement>>;
  placeholder?: string;
  iconPosition?: "start" | "end";
  type?: string;
  className?: string;
};

export default function Input({
  error,
  icon: Icon,
  placeholder,
  iconPosition = "start",
  type,
  className,
  ...props
}: Input) {
  const inputId = props.name;
  return (
    <div>
      {Icon && iconPosition === "start" && <Icon className="" />}
      <input
        placeholder={placeholder}
        className={twMerge(clsx("px-4", className, error && "ring-error"))}
        type={type}

        {...props}
        id={inputId}
      />
      {Icon && iconPosition === "end" && <Icon />}
    </div>
  );
}
