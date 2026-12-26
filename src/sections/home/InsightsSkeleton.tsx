export default function InsightsSkeleton() {
  return (
    <div
      role="status"
      aria-busy="true"
      className="mt-6 grid gap-6 motion-safe:animate-pulse md:mt-8 md:grid-cols-3 md:gap-4 lg:mt-9 lg:gap-6"
    >
      <span className="sr-only">กำลังโหลดบทความ</span>

      {Array.from({ length: 3 }, (_, index) => (
        <div
          key={index}
          aria-hidden="true"
          className="flex min-w-0 overflow-hidden rounded-[18px] border border-[#E5EDE8] bg-white md:flex-col"
        >
          {/* Image */}
          <div className="w-29 shrink-0 bg-[#D6E7DE] sm:w-37.5 md:h-35 md:w-full lg:h-55" />

          {/* Content */}
          <div className="flex min-w-0 flex-1 flex-col p-4 sm:px-5 md:p-4 lg:p-5">
            <div className="flex flex-wrap items-center gap-2">
              <div className="h-3 w-16 rounded bg-[#C8DED3]" />
              <div className="h-3 w-12 rounded bg-[#D6E7DE]" />
            </div>

            <div className="mt-2 space-y-2">
              <div className="h-4 w-full rounded bg-[#C8DED3] md:h-5" />
              <div className="h-4 w-4/5 rounded bg-[#C8DED3] md:h-5" />
              <div className="h-4 w-3/5 rounded bg-[#C8DED3] md:hidden" />
            </div>

            <div className="mt-3 hidden space-y-2 md:block">
              <div className="h-3 w-full rounded bg-[#E5EEE9]" />
              <div className="h-3 w-3/4 rounded bg-[#E5EEE9]" />
            </div>

            <div className="mt-auto flex min-h-8 items-center pt-2">
              <div className="h-3 w-28 rounded bg-[#D6E7DE]" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
