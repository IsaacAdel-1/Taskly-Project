import type { ReactNode } from "react";
import AuthHeader from "./AuthHeader";
import { twMerge } from "tailwind-merge";
import clsx from "clsx";
export interface AuthLaoutProps {
  header: string;
  p: string;
  children: ReactNode;
  FormClasses?: string;
  headerPosition: "start" | "center";
  headerClasses?: string;
  pClasses?: string;
}
export default function AuthLayout({
  header,
  p,
  children,
  FormClasses,
  headerPosition,
  headerClasses,
  pClasses,
}: AuthLaoutProps) {
  return (
    <div className="min-h-screen bg-ink-50 pb-10">
      <AuthHeader />
      <div
        className={twMerge(
          `shadow-sm" mx-auto mb-20 rounded-lg bg-canvas-alt p-12`,
          FormClasses,
        )}
      >
        <header className="flex w-fit flex-col justify-center">
          <h2
            className={twMerge(
              clsx(
                `w-full text-[30px] font-semibold text-navy-700`,
                headerPosition === "center" && "text-center",
              ),
              headerClasses,
            )}
          >
            {header}
          </h2>
          <p
            className={twMerge(
              clsx(
                `mt-2 w-fit text-[14px] text-ink-600`,
                headerPosition === "center" && "text-center",
              ),
              pClasses,
            )}
          >
            {p}
          </p>
        </header>
        {children}
      </div>
    </div>
  );
}
