const topics = [
  {
    label: "สมองและระบบประสาท",
    icon: (
      <>
        <path d="M12 19V5a3 3 0 0 0-5.5-1.7A4.5 4.5 0 0 0 4 10a4 4 0 0 0 2 7.5A3.5 3.5 0 0 0 12 19Z" />
        <path d="M12 19V5a3 3 0 0 1 5.5-1.7A4.5 4.5 0 0 1 20 10a4 4 0 0 1-2 7.5A3.5 3.5 0 0 1 12 19Z" />
        <path d="M8 8c2 0 3 1 4 3M16 8c-2 0-3 1-4 3" />
      </>
    ),
  },
  {
    label: "เทคโนโลยีการแพทย์",
    icon: (
      <>
        <path d="M8 3v5a4 4 0 0 0 8 0V3" />
        <path d="M6 3h4M14 3h4" />
        <path d="M12 12v3a5 5 0 0 0 10 0v-2" />
        <circle cx="22" cy="11" r="1" />
      </>
    ),
  },
  {
    label: "การดูแลสุขภาพเชิงป้องกัน",
    icon: (
      <>
        <path d="M20 4c-9 0-15 4-15 11a5 5 0 0 0 5 5c7 0 11-6 10-16Z" />
        <path d="M4 21c3-6 7-10 13-13" />
      </>
    ),
  },
];

export default function InsightsHero() {
  return (
    <section
      aria-labelledby="insights-heading"
      className="relative grid items-center gap-8 pb-10 pt-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12 lg:pb-12 lg:pt-16"
    >
      <div className="min-w-0">
        <p className="text-caption font-semibold tracking-[0.18em] text-[#168568]">
          NEUROLINK INSIGHTS
        </p>

        <h1
          id="insights-heading"
          className="mt-5 text-h1 font-bold leading-[1.25] tracking-tight text-[#0B3328] lg:text-h1-desktop"
        >
          เรื่องสุขภาพที่ควรรู้
          <br />
          <span className="text-[#168568]">เพื่อวันข้างหน้าที่ดีกว่า</span>
        </h1>

        <div
          aria-hidden="true"
          className="mt-6 h-1 w-16 rounded-full bg-linear-to-r from-[#087D56] to-[#A5FFCC]"
        />

        <p className="mt-5 max-w-[580px] text-body leading-[1.9] text-[#344D43] lg:text-lead">
          บทความและองค์ความรู้ด้านสุขภาพ เทคโนโลยี และการดูแลคุณภาพชีวิต
          เพื่อช่วยให้ทุกคนเข้าใจมากขึ้น และดูแลสุขภาพได้อย่างมั่นใจ
        </p>
      </div>

      {/* Desktop Glass Topics */}
      <div
        role="group"
        aria-label="หัวข้อความรู้ด้านสุขภาพ"
        className="hidden grid-cols-3 gap-4 lg:grid"
      >
        {topics.map((topic, index) => (
          <div
            key={topic.label}
            className="insights-glass-reveal group/topic min-w-0 pt-7"
            style={{
              animationDelay: `${350 + index * 150}ms`,
            }}
          >
            <div className="insights-glass-hover relative flex h-28 flex-col items-center justify-end rounded-3xl border border-white/80 bg-white/40 px-3 pb-5 text-center shadow-sm backdrop-blur-lg">
              <span className="absolute -top-7 flex size-14 items-center justify-center rounded-full border border-white bg-white/80 text-brand shadow-sm">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.7}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-6"
                  aria-hidden="true"
                >
                  {topic.icon}
                </svg>
              </span>

              <p className="flex min-h-10 items-center justify-center text-caption font-semibold leading-normal text-brand">
                {topic.label}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
