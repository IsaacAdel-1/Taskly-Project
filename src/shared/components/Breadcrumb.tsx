import { Link } from "react-router";
import GreaterThanIcon from "../../assets/icons/GreaterThanIcon.svg?react";
import { twMerge } from "tailwind-merge";

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

export function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <div className="flex items-center gap-2 text-sm">
      {items.map((item, index) => (
        <div key={index} className="flex items-center gap-2">
          {item.href ? (
            <Link
              to={item.href}
              className={twMerge(
                index % 2 !== 0 && "text-[12px] font-bold text-navy-700",
                "text-[12px] font-bold text-gray-500",
              )}
            >
              {item.label}
            </Link>
          ) : (
            <span
              className={twMerge(
                `text-[12px] text-gray-900`,
                index % 2 !== 0 && "text-[12px] font-bold text-navy-700",
              )}
            >
              {item.label}
            </span>
          )}

          {index < items.length - 1 && (
            <span>
              <GreaterThanIcon className="h-3 w-4 text-slate-500" />
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
