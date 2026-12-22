import type { ReactNode } from "react";
import { Breadcrumb, type BreadcrumbItem } from "./Breadcrumb";

type PageHeaderProps = {
  title: string;
  subtitle?: string;
  breadcrumb?: BreadcrumbItem[];
  actions?: ReactNode;
  loading?: boolean;
};

export default function PageHeader({
  title,
  subtitle,
  breadcrumb,
  actions,
  loading = false,
}: PageHeaderProps) {
  return (
    <div className="px-8 pb-6">
      {breadcrumb && <Breadcrumb items={breadcrumb} />}

      <div className="flex items-end justify-between">
        <div>
          <p className="text-[30px] font-semibold tracking-[-.4px] text-navy-700">
            {title}
          </p>
          <p className="text-[14px] text-ink-500">{subtitle}</p>
        </div>
        {loading ? (
          <div className="h-10 w-52.25 rounded-xs bg-tint-300"></div>
        ) : (
          <div>{actions}</div>
        )}
      </div>
    </div>
  );
}
