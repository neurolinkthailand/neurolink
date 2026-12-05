"use client";

import Button from "@/components/Button";

export default function SolutionsHero() {
  return (
    <section
      aria-labelledby="solutions-heading"
      className="solutions-hero relative isolate -mt-20 min-h-svh overflow-hidden bg-page bg-[url('/images/solutions/hero-light-mobile.png')] bg-cover bg-[center_calc(100%+64px)] bg-no-repeat pt-20 md:bg-[center_calc(100%+180px)] lg:bg-[url('/images/solutions/hero-light-desktop.png')] lg:bg-[40%_center] xl:bg-center"
    >
      <div
        aria-hidden="true"
        className="solutions-motion pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="solutions-energy hidden lg:block" />
        <div className="solutions-glow" />
        <div className="solutions-particles">
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 pt-20 text-center sm:px-8 md:pt-24 lg:max-w-[1440px] lg:px-14 xl:px-24 lg:text-left xl:pt-28">
        <div className="solutions-hero-content mx-auto max-w-[580px] lg:mx-0">
          <p className="text-caption font-semibold tracking-[0.18em] text-[#398366]">
            NEUROLINK AI — OUR SOLUTIONS
          </p>

          <h1
            id="solutions-heading"
            className="mt-5 text-h1 font-bold leading-[1.2] tracking-tight text-[#0B3328] md:text-h1-desktop xl:text-[64px]"
          >
            Innovation for
            <br />
            <span className="text-[#168568]">Better Living</span>
          </h1>

          <h2 className="mt-6 text-h4 font-semibold leading-[1.6] text-[#174D3C] lg:text-h4-desktop">
            นวัตกรรมเพื่อทุกมิติของการดูแลสุขภาพ
          </h2>

          <p className="mx-auto mt-4 max-w-[460px] text-body leading-[1.9] text-[#344D43] lg:mx-0 lg:max-w-[380px] lg:text-lead xl:max-w-[460px]">
            เชื่อมโยงวิทยาศาสตร์ เทคโนโลยี และการดูแลสุขภาพเข้าด้วยกัน
            เพื่อคุณภาพชีวิตที่ดีขึ้นในทุกวัน
          </p>

          <Button
            href="#solution-portfolio"
            className="mt-6 lg:mt-8"
            onClick={(e) => {
              e.preventDefault();

              document.getElementById("solution-portfolio")?.scrollIntoView({
                behavior: "smooth",
              });

              window.history.replaceState(
                null,
                "",
                window.location.pathname + window.location.search,
              );
            }}
          >
            สำรวจโซลูชันของเรา
          </Button>
        </div>
      </div>
    </section>
  );
}
