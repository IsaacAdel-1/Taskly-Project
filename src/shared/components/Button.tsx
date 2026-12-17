import { type LucideIcon } from "lucide-react";
import { twMerge } from "tailwind-merge";
import type { ComponentProps, ReactNode } from "react";

type ButtonProps = ComponentProps<"button"> & {
  label: string | ReactNode;
  icon?: LucideIcon;
  variant?: "primary" | "dark";
  style?: string;
};
export default function Button({
  label,
  icon: Icon,
  variant = "primary",
  style,
  ...props
}: ButtonProps) {
  const VARIANTS = {
    primary: "bg-linear-to-r from-brand to-brand-500  ",
    dark: "bg-navy-700",
  };
  return (
    <button
      className={twMerge(
        `rounded-xs ${VARIANTS[variant]} cursor-pointer py-3 text-label-medium`,
        style,
      )}
      {...props}
    >
      {Icon && <Icon className="me-.8" />} {label}
    </button>
  );
}
