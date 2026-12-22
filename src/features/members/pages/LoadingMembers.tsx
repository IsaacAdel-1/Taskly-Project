const skeleton = "animate-pulse rounded bg-brand-100";

export default function LoadingMembers() {
  return (
    <div className="p-8">
      <header className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <p className={`${skeleton} h-3 w-14`}></p>
            <span className="text-[10px] text-ink-300">/</span>
            <p className={`${skeleton} h-3 w-20`}></p>
          </div>

          <p className={`${skeleton} mt-5 h-8 w-55`}></p>
          <p className={`${skeleton} mt-2 h-3 w-full max-w-82`}></p>
        </div>

        <p className={`${skeleton} h-10 w-34 shrink-0`}></p>
      </header>

      <div className="mx-auto mt-12 w-full max-w-lg rounded-lg bg-canvas-alt px-5 pb-12 shadow-sm">
        <div className="flex items-center justify-between border-b border-black/5 py-4">
          <div className="flex items-center gap-7">
            <p className={`${skeleton} h-2.5 w-7`}></p>
            <p className={`${skeleton} h-2.5 w-20`}></p>
          </div>
          <p className={`${skeleton} me-6 h-2.5 w-20`}></p>
        </div>

        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="flex items-center justify-between gap-4 pt-10"
          >
            <div className="flex min-w-0 flex-1 items-center gap-5">
              <p className={`${skeleton} size-8.5 shrink-0 rounded-lg`}></p>
              <p className={`${skeleton} h-4 w-full max-w-41`}></p>
            </div>
            <p className={`${skeleton} h-3.5 w-full max-w-34`}></p>
          </div>
        ))}
      </div>
    </div>
  );
}
