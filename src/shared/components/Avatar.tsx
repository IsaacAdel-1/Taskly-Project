interface Avatar {}
export default function Avatar({
  type,
  name,
}: {
  type: "solid" | "soft";
  name: string;
}) {
  const initialLetters = name.split(" ")[0][0] + name.split(" ")[1][0];
  const variants = {
    solid: "bg-primary text-white",
    soft: "bg-primary-50 text-primary",
  };

  return (
    <p className={`h-10 w-10 text-label-large ${variants[type]}`}>
      {initialLetters}
    </p>
  );
}
