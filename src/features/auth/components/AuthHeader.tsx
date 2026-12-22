import Logo from "../../../assets/icons/Logo.svg?react";

export default function AuthHeader() {
  return (
    <header className="flex items-center gap-2 bg-ink-50 py-6.5 ps-10">
      <Logo />
      <p className="text-[20px] font-bold tracking-[-.2px] text-navy-700">
        TASKLY
      </p>
    </header>
  );
}
