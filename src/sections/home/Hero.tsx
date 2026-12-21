import Button from "@/components/Button";

const features = [
  {
    title: "เทคโนโลยีและข้อมูล",
    description: "เพื่อการดูแลสุขภาพที่เข้าใจง่าย",
    icon: "data",
  },
  {
    title: "องค์ความรู้ทางการแพทย์",
    description: "เชื่อมโยงความรู้กับนวัตกรรม",
    icon: "medical",
  },
  {
    title: "การดูแลที่เข้าถึงง่าย",
    description: "เพื่อสุขภาพที่ดีขึ้นในทุกช่วงวัย",
    icon: "care",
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
      className="size-6"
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
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-white/85 via-white/50 to-white/15 lg:bg-linear-to-r lg:from-white/85 lg:via-white/25 lg:to-transparent"
      />

      {/* Hero Layout */}
      <div className="relative mx-auto grid min-h-dvh max-w-[1440px] grid-cols-1 content-center gap-10 px-5 pb-12 pt-28 lg:items-center lg:px-24 lg:py-24">
        {/* Hero Content */}
        <div className="relative z-10 mx-auto w-full max-w-[650px] text-center lg:mx-0 lg:text-left">
          <p className="mx-auto max-w-[300px] text-xs font-medium leading-[1.9] tracking-[0.18em] text-[#506960] lg:mx-0 lg:max-w-none lg:text-body lg:tracking-[0.12em]">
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

          <p className="mt-7 hidden max-w-[520px] text-body leading-[1.8] text-[#40584E] lg:block">
            NeuroLink ผสานเทคโนโลยี องค์ความรู้ทางการแพทย์ และข้อมูลสุขภาพ
            เพื่อสนับสนุนการดูแลสุขภาพที่เข้าถึงง่าย เข้าใจได้ และนำไปใช้ได้จริง
          </p>

          <div className="mt-9 hidden lg:flex">
            <Button href="/solutions">สำรวจโซลูชันของเรา</Button>
          </div>
        </div>

        {/* Mobile / Tablet Glass Cards */}
        <div className="relative z-10 mx-auto flex w-full max-w-[420px] flex-col items-center gap-4 lg:hidden">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="hero-glass-enter relative flex w-full max-w-[360px] items-center gap-3 rounded-[22px] border border-white/80 bg-white/20 p-4 shadow-[0_16px_48px_rgba(13,65,45,0.14),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-lg backdrop-saturate-150"
              style={{
                animationDelay: `${0.3 + index * 0.2}s`,
              }}
            >
              <div className="flex size-12 shrink-0 items-center justify-center rounded-full border border-white/70 bg-white/35 text-brand backdrop-blur-sm">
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
          <div className="mt-6 flex w-full justify-center">
            <Button href="/solutions">สำรวจโซลูชันของเรา</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
