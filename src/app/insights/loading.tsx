export default function InsightsLoading() {
  return (
    <main
      className="insights-page min-h-screen"
      aria-busy="true"
      aria-label="กำลังโหลดบทความ"
    >
      <div className="insights-background-content motion-safe:animate-pulse">
        {/* Hero */}
        <section className="px-5 pt-12 pb-10 sm:px-8 lg:pb-5">
          <div className="mx-auto grid max-w-[1120px] items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="min-w-0">
              <div className="h-4 w-40 rounded-full bg-[#C8DED3]" />

              <div className="mt-5 h-10 w-4/5 rounded-lg bg-[#C8DED3] lg:h-12" />
              <div className="mt-3 h-10 w-full rounded-lg bg-[#C8DED3] lg:h-12" />

              <div className="mt-5 h-[3px] w-12 rounded-full bg-[#C8DED3] lg:h-px lg:w-60" />

              <div className="mt-5 space-y-3">
                <div className="h-4 w-full rounded bg-[#D6E7DE]" />
                <div className="h-4 w-3/4 rounded bg-[#D6E7DE]" />
              </div>
            </div>

            {/* Desktop Glass Topics */}
            <div className="hidden translate-y-5 gap-4 lg:flex">
              {Array.from({ length: 3 }, (_, index) => (
                <div key={index} className="relative flex-1 pt-7">
                  <div className="flex h-28 items-end justify-center rounded-[28px] border border-white/60 bg-white/40 px-3 pb-6">
                    <div className="absolute top-0 left-1/2 size-16 -translate-x-1/2 rounded-full bg-[#D6E7DE]" />
                    <div className="h-3 w-full rounded-full bg-[#C8DED3]" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Story */}
        <section className="px-5 pt-8 sm:px-8 lg:pt-4">
          <div className="relative mx-auto grid max-w-[1120px] overflow-hidden rounded-[22px] border border-[#E3EBE6] bg-white lg:block lg:min-h-[380px] lg:rounded-[28px]">
            <div className="min-h-[210px] bg-[#D6E7DE] sm:min-h-[300px] lg:absolute lg:inset-0" />

            <div className="relative flex flex-col justify-center px-6 py-7 sm:px-9 lg:my-6 lg:ml-6 lg:min-h-[332px] lg:w-[47%] lg:rounded-[24px_56px_52px_24px] lg:bg-white/80 lg:px-8 lg:py-6">
              <div className="h-7 w-32 rounded-full bg-[#D6E7DE]" />

              <div className="mt-4 h-4 w-24 rounded bg-[#D6E7DE]" />

              <div className="mt-3 space-y-3">
                <div className="h-7 w-full rounded bg-[#C8DED3]" />
                <div className="h-7 w-4/5 rounded bg-[#C8DED3]" />
              </div>

              <div className="mt-4 space-y-3">
                <div className="h-4 w-full rounded bg-[#E5EEE9]" />
                <div className="h-4 w-3/4 rounded bg-[#E5EEE9]" />
              </div>

              <div className="mt-5 flex min-h-11 items-center">
                <div className="h-4 w-36 rounded bg-[#D6E7DE]" />
              </div>
            </div>
          </div>
        </section>

        {/* Article Explorer */}
        <section className="px-5 pt-7 pb-8 sm:px-8 lg:pt-12 lg:pb-24">
          <div className="mx-auto max-w-[1120px]">
            <div className="mb-7 hidden items-center gap-5 lg:flex">
              <div className="h-4 w-44 rounded bg-[#C8DED3]" />
              <div className="h-px flex-1 bg-[#D6E7DE]" />
              <div className="h-4 w-56 rounded bg-[#D6E7DE]" />
            </div>

            {/* Category Filter */}
            <div className="flex gap-2 overflow-hidden pb-3 lg:gap-2.5">
              {Array.from({ length: 4 }, (_, index) => (
                <div
                  key={index}
                  className="h-11 w-28 shrink-0 rounded-full bg-[#D6E7DE]"
                />
              ))}
            </div>

            {/* Article Cards */}
            <div className="mt-6 grid auto-rows-[164px] gap-4 sm:auto-rows-[180px] md:auto-rows-[300px] md:grid-cols-2 lg:mt-9 lg:auto-rows-[350px] lg:grid-cols-3 lg:gap-6">
              {Array.from({ length: 6 }, (_, index) => (
                <div
                  key={index}
                  className={`overflow-hidden rounded-2xl border border-[#E0EAE3] bg-white ${
                    index >= 3 ? "hidden md:flex" : "flex"
                  } md:flex-col`}
                >
                  <div className="w-2/5 shrink-0 bg-[#D6E7DE] md:h-[150px] md:w-full" />

                  <div className="flex min-w-0 flex-1 flex-col justify-center gap-3 p-4 md:p-5">
                    <div className="h-3 w-1/3 rounded bg-[#D6E7DE]" />
                    <div className="h-5 w-full rounded bg-[#C8DED3]" />
                    <div className="h-5 w-3/4 rounded bg-[#C8DED3]" />
                    <div className="h-3 w-full rounded bg-[#E5EEE9]" />
                    <div className="h-3 w-2/3 rounded bg-[#E5EEE9]" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
