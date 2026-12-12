export default function ProjectCardSkeleton() {
  return (
    <div className="flex flex-col gap-3 rounded-lg p-6">
      <div className="h-20 w-full rounded bg-tint-300" />
      <div className="h-6 w-3/4 rounded-xs bg-tint-300" />
      <div className="h-4 w-1/2 rounded-xs bg-tint-300" />
    </div>
  );
}
