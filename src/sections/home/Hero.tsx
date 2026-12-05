import Button from "@/components/Button";

const features = [
  {
    title: "เทคโนโลยีและข้อมูล",
    description: "เพื่อการดูแลสุขภาพที่เข้าใจง่าย",
    icon: "data",
    position: "lg:mr-24",
  },
  {
    title: "องค์ความรู้ทางการแพทย์",
    description: "เชื่อมโยงความรู้กับนวัตกรรม",
    icon: "medical",
    position: "lg:mr-0",
  },
  {
    title: "การดูแลที่เข้าถึงง่าย",
    description: "เพื่อสุขภาพที่ดีขึ้นในทุกช่วงวัย",
    icon: "care",
    position: "lg:mr-16",
  },
] as const;

type FeatureIconType = (typeof features)[number]["icon"];

const iconPaths = {
  data: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="5" />
      <path d="M9 8v8m6-8v8M7 12h10M12 6v12" />
    </>
  ),
  medical: (
    <>
      <path d="M6 3v5a6 6 0 0 0 12 0V3M6 3H4M18 3h2" />
      <path d="M12 14v4a3 3 0 0 0 6 0v-2" />
    </>
  ),
  care: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3 20v-2a6 6 0 0 1 12 0v2M17 10l2 2 3-3" />
    </>
  ),
};

function FeatureIcon({ type }: { type: FeatureIconType }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      className="h-6 w-6"
      aria-hidden="true"
    >
      {iconPaths[type]}
    </svg>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate -mt-20 overflow-hidden bg-[#EAF4EE]"
    >
      {/* Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-cover bg-center lg:hidden"
        style={{
          backgroundImage: "url('/images/hero-neurolink-mobile.png')",
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 hidden bg-cover bg-center lg:block"
        style={{
          backgroundImage: "url('/images/hero-neurolink.png')",
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-white/85 via-white/50 to-white/15 lg:bg-gradient-to-r lg:from-white/85 lg:via-white/25 lg:to-transparent"
      />

      {/* Hero Layout */}
      <div className="relative mx-auto grid min-h-dvh max-w-[1440px] grid-cols-1 content-center gap-10 px-5 pb-12 pt-28 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-8 lg:px-24 lg:py-24">
        {/* Hero Content */}
        <div className="relative z-10 mx-auto w-full max-w-[650px] text-center lg:mx-0 lg:text-left">
          <p className="mx-auto max-w-[300px] text-[12px] font-medium leading-[1.9] tracking-[0.18em] text-[#506960] lg:mx-0 lg:max-w-none lg:text-body lg:tracking-[0.12em]">
            TECHNOLOGY FOR BETTER HEALTH
            <br />
            TODAY AND TOMORROW
          </p>

          <h1 className="mt-7 text-h1 font-bold leading-[1.25] tracking-[-0.035em] text-[#0B3328] lg:mt-8 lg:text-h1-desktop">
            เชื่อมต่อเทคโนโลยี
            <br />
            <span className="font-medium text-[#477B67]">
              เพื่อสุขภาพที่ดียิ่งขึ้น
            </span>
          </h1>

          <p className="mx-auto mt-6 hidden max-w-[440px] text-body leading-[1.8] text-[#40584E] lg:mx-0 lg:mt-7 lg:block lg:max-w-[520px]">
            NeuroLink ผสานเทคโนโลยี องค์ความรู้ทางการแพทย์ และข้อมูลสุขภาพ
            เพื่อสนับสนุนการดูแลสุขภาพที่เข้าถึงง่าย เข้าใจได้ และนำไปใช้ได้จริง
          </p>

          <div className="mt-6 hidden justify-center lg:mt-9 lg:flex lg:justify-start">
            <Button href="/solutions">สำรวจโซลูชันของเรา</Button>
          </div>
        </div>

        {/* Glass Cards */}
        <div className="relative z-10 mx-auto flex w-full max-w-[420px] flex-col items-center gap-4 lg:mx-0 lg:max-w-none lg:items-end lg:gap-10">
          {/* Desktop Light Trail */}
          <svg
            aria-hidden="true"
            viewBox="0 0 420 520"
            fill="none"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 hidden h-full w-full overflow-visible lg:block"
          >
            <path
              d="M160 0 C 20 130, 20 330, 200 520"
              stroke="#E5FFFA"
              strokeWidth="9"
              strokeOpacity="0.25"
            />

            <path
              d="M160 0 C 20 130, 20 330, 200 520"
              stroke="#A9FFF0"
              strokeWidth="2"
              strokeOpacity="0.85"
              className="hero-light-trail"
              pathLength="1"
            />

            {[
              { cx: 115, cy: 70 },
              { cx: 75, cy: 260 },
              { cx: 200, cy: 520 },
            ].map(({ cx, cy }) => (
              <circle
                key={cy}
                cx={cx}
                cy={cy}
                r="5"
                fill="#E5FFFA"
                className="hero-light-node"
              />
            ))}
          </svg>

          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={[
                "hero-glass-enter relative flex w-full max-w-[360px] items-center gap-3 rounded-[22px] p-4",
                "border border-white/80 bg-white/20",
                "shadow-[0_16px_48px_rgba(13,65,45,0.14),inset_0_1px_0_rgba(255,255,255,0.85)]",
                "backdrop-blur-lg backdrop-saturate-150",
                "transition-[box-shadow,border-color] duration-300",
                "lg:gap-4 lg:rounded-[24px] lg:p-5",
                "lg:hover:border-white lg:hover:shadow-[0_20px_52px_rgba(13,65,45,0.22)]",
                feature.position,
              ].join(" ")}
              style={{
                animationDelay: `${0.3 + index * 0.2}s`,
              }}
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/70 bg-white/35 text-[#174D3C] backdrop-blur-sm">
                <FeatureIcon type={feature.icon} />
              </div>

              <div className="min-w-0 flex-1">
                <h2 className="text-body font-semibold text-[#0B3328]">
                  {feature.title}
                </h2>

                <p className="mt-1 text-body leading-relaxed text-[#506960]">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}

          {/* Mobile / Tablet CTA */}
          <div className="mt-6 flex w-full justify-center lg:hidden">
            <Button href="/solutions">สำรวจโซลูชันของเรา</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
