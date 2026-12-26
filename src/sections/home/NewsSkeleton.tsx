export default function NewsSkeleton() {
  return (
    <div
      className="mt-6 motion-safe:animate-pulse lg:mt-9"
      role="status"
      aria-busy="true"
    >
      <span className="sr-only">กำลังโหลดข่าวสาร</span>

      <div
        aria-hidden="true"
        className="mb-5 hidden items-center justify-end gap-3 md:flex"
      >
        <div className="mr-2 h-4 w-12 rounded bg-[#D6E7DE]" />
        <div className="size-11 rounded-full bg-[#D6E7DE]" />
        <div className="size-11 rounded-full bg-[#D6E7DE]" />
      </div>

      <div
        aria-hidden="true"
        className="overflow-hidden rounded-2xl border border-outline bg-white md:grid md:grid-cols-[1.15fr_1fr]"
      >
        {/* Image */}
        <div className="aspect-16/10 bg-[#D6E7DE] md:aspect-auto md:min-h-90" />

        {/* Content */}
        <div className="flex flex-col justify-center p-6 md:p-8 lg:p-12">
          <div className="h-4 w-32 rounded bg-[#C8DED3]" />
          <div className="mt-2 h-4 w-28 rounded bg-[#D6E7DE]" />

          <div className="mt-4 space-y-3">
            <div className="h-7 w-full rounded bg-[#C8DED3]" />
            <div className="h-7 w-4/5 rounded bg-[#C8DED3]" />
          </div>

          <div className="mt-4 h-0.5 w-12 bg-[#C8DED3]" />

          <div className="mt-4 space-y-3">
            <div className="h-4 w-full rounded bg-[#E5EEE9]" />
            <div className="h-4 w-full rounded bg-[#E5EEE9]" />
            <div className="h-4 w-3/4 rounded bg-[#E5EEE9]" />
          </div>

          <div className="mt-6 h-12 w-44 rounded-full bg-[#D6E7DE]" />
        </div>
      </div>
    </div>
  );
}
