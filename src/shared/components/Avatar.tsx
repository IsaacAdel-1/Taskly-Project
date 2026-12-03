import { twMerge } from "tailwind-merge";

interface Avatar {}
export default function Avatar({
  type,
  name,
  className,
}: {
  type: "solid" | "soft";
  name: string;
  className?: string;
}) {
  const initialLetters = name.split(" ")[0][0] + name.split(" ")[1][0];
  const variants = {
    solid: "bg-navy-700 text-canvas-alt",
    soft: "bg-primary-50 text-primary",
  };

  return (
    <p
      className={twMerge(
        `flex h-10 w-10 items-center justify-center text-label-large font-bold ${variants[type]}`,
        className,
      )}
    >
      {initialLetters}
    </p>
  );
}
