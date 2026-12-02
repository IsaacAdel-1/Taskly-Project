import { type LucideIcon } from "lucide-react";
import { twMerge } from "tailwind-merge";
import type { ComponentProps } from "react";

type ButtonProps = ComponentProps<"button"> & {
  label: string;
  icon?: LucideIcon;
  style?: string;
};
export default function Button({
  label,
  icon: Icon,
  style,
  ...props
}: ButtonProps) {
  return (
    <button
      className={twMerge(
        `rounded-xs bg-linear-to-r from-brand to-brand-500 py-3 text-label-medium`,
        style,
      )}
      {...props}
    >
      {Icon && <Icon className="me-.8" />} {label}
    </button>
  );
}
