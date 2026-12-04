import type { ReactNode } from "react";

type PageHeaderProps = {
  title: string;
  subtitle?: string;
  breadcrumb?: ReactNode;
  actions?: ReactNode;
};

export default function PageHeader({
  title,
  subtitle,
  breadcrumb,
  actions,
}: PageHeaderProps) {
  return (
    <div className="px-8 pt-8 pb-6">
      <div className="mb-6">{breadcrumb}</div>

      <div className="flex items-end justify-between">
        <div>
          <p className="text-[30px] font-semibold tracking-[-.4px] text-navy-700">
            {title}
          </p>
          <p className="text-[14px] text-ink-500">{subtitle}</p>
        </div>
        <div>{actions}</div>
      </div>
    </div>
  );
}
