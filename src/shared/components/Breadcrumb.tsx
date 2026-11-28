import { Link } from "react-router";
import GreaterThanIcon from "@/assets/icons/GreaterThanIcon.svg?react";

type BreadcrumbItem = {
  label: string;
  href?: string;
};

export function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <div className="flex gap-2 text-sm">
      {items.map((item, index) => (
        <div key={index} className="flex gap-2">
          {item.href ? (
            <Link to={item.href} className="text-gray-500">
              {item.label}
            </Link>
          ) : (
            <span className="text-gray-900">{item.label}</span>
          )}

          {index < items.length - 1 && (
            <span>
              <GreaterThanIcon className="h-1.5 w-1 text-slate-500" />
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
