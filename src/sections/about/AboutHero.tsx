export default function AboutPage() {
  return (
    <main>
      <section
        aria-labelledby="about-heading"
        className="relative isolate -mt-20 flex min-h-svh items-start overflow-hidden bg-[#EAF7FC] bg-[url('/images/about/about-hero-mobile-bg.png')] bg-cover bg-center bg-no-repeat px-5 pb-20 pt-40 sm:px-8 lg:items-center lg:bg-[url('/images/about/about-hero-bg.png')] lg:px-14 lg:pb-24 lg:pt-20"
      >
        {/* Soft Overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-b from-white/70 via-white/85 to-transparent lg:bg-linear-to-r lg:from-white/60 lg:via-white/15"
        />

        {/* Animated Light Trail */}
        <svg
          aria-hidden="true"
          className="about-light-trail pointer-events-none absolute -right-[5%] top-[4%] hidden h-[70%] w-[66%] lg:block"
          viewBox="0 0 900 500"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M 0 490 Q 380 10 900 25"
            stroke="#B8FFF1"
            strokeWidth="10"
            opacity="0.28"
            className="about-light-glow"
          />
          <path
            d="M 0 490 Q 380 10 900 25"
            stroke="#DFFFF9"
            strokeWidth="2"
            opacity="0.9"
            className="about-light-line"
          />
        </svg>

        {/* Content */}
        <div className="relative z-10 mx-auto w-full max-w-7xl lg:max-w-[1328px]">
          <div className="mx-auto max-w-[720px] text-center lg:mx-0 lg:text-left">
            <p className="about-text-reveal about-text-delay-1 text-caption font-semibold tracking-[0.18em] text-[#16825D]">
              ABOUT NEUROLINK
            </p>

            <h1
              id="about-heading"
              className="about-text-reveal about-text-delay-2 mt-5 text-h1 font-bold leading-[1.2] tracking-tight text-[#0B3328] md:text-h1-desktop xl:text-[64px]"
            >
              Connecting Technology
              <br className="hidden lg:block" /> with{" "}
              <span className="text-[#16825D]">Better Health</span>
            </h1>

            <h2 className="about-text-reveal about-text-delay-3 mt-6 text-h4 font-semibold leading-[1.6] text-[#0B3328] lg:text-h4-desktop">
              เชื่อมต่อเทคโนโลยี
              <br className="lg:hidden" />
              เพื่อสุขภาพและคุณภาพชีวิตที่ดีกว่า
            </h2>

            <div
              aria-hidden="true"
              className="about-text-reveal about-text-delay-4 mx-auto mt-6 h-1 w-16 rounded-full bg-linear-to-r from-[#087D56] to-[#A5FFCC] lg:mx-0"
            />

            <p className="about-text-reveal about-text-delay-4 mx-auto mt-5 max-w-[580px] text-body leading-[1.9] text-[#344D43] lg:mx-0 lg:text-lead">
              เราเชื่อว่าเทคโนโลยีด้านสุขภาพที่ดี
              ไม่ใช่เพียงความก้าวหน้าของนวัตกรรม แต่คือการทำให้ผู้คนเข้าถึง
              เข้าใจ และดูแลสุขภาพของตนเองได้ดียิ่งขึ้น
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
