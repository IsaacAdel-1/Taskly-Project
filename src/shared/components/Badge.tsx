// components/ui/badge.tsx
import { twMerge } from "tailwind-merge";

type BadgeVariant =
  | "epic"
  | "blocked"
  | "reopened"
  | "in-progress"
  | "in-review"
  | "ready-for-qa"
  | "ready-for-prod";

const variantClasses: Record<BadgeVariant, string> = {
  epic: "bg-blue-100 text-blue-700",
  blocked: "bg-red-100 text-red-700",
  reopened: "bg-red-700 text-white",
  "in-progress": "bg-blue-100 text-blue-900",
  "in-review": "bg-indigo-100 text-indigo-900",
  "ready-for-qa": "bg-blue-950 text-white",
  "ready-for-prod": "bg-green-800 text-white",
};

type BadgeProps = {
  variant: BadgeVariant;
  children: React.ReactNode;
  className?: string;
};

export function Badge({ variant, children, className }: BadgeProps) {
  return (
    <span
      className={twMerge(
        "inline-flex items-center rounded-md px-2 py-0.5 text-xs font-bold whitespace-nowrap",
        variantClasses[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
