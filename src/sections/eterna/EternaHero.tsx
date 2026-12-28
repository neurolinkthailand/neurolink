"use client";
import Button from "@/components/Button";

export default function EternaHero() {
  return (
    <section
      aria-labelledby="eterna-heading"
      className="relative isolate -mt-24 min-h-[max(100svh,215vw)] overflow-hidden bg-white bg-[url('/images/eterna/hero-mobile.png')] bg-cover bg-bottom bg-no-repeat pt-20 lg:min-h-svh lg:bg-[url('/images/eterna/hero-desktop.png')] lg:bg-center"
    >
      <div
        aria-hidden="true"
        className="solutions-motion pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="solutions-glow" />
        <div className="solutions-particles">
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-linear-to-t from-white to-transparent lg:h-20"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 pt-6 sm:pt-10 text-center sm:px-8 lg:flex lg:min-h-[calc(100svh-80px)] lg:max-w-[1440px] lg:items-center lg:px-14 lg:py-2 lg:text-left xl:px-24">
        <div className="solutions-hero-content mx-auto max-w-[580px] lg:mx-0 lg:-translate-y-10">
          <div className="relative inline-block pb-4">
            <p className="text-caption font-semibold tracking-[0.28em] text-brand lg:text-body">
              NEUROLINK
            </p>

            <svg
              aria-hidden="true"
              viewBox="0 0 180 28"
              className="pointer-events-none absolute -bottom-1 left-1/2 h-6 w-[160px] -translate-x-1/2 overflow-visible lg:w-[180px]"
            >
              <defs>
                <linearGradient id="eterna-wave">
                  <stop offset="0%" stopColor="#8EBFA3" stopOpacity="0" />
                  <stop offset="45%" stopColor="#168568" />
                  <stop offset="75%" stopColor="#84CC16" />
                  <stop offset="100%" stopColor="#D9E8A4" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M2 20 C65 -4 104 43 178 2"
                fill="none"
                stroke="url(#eterna-wave)"
                strokeWidth="2.5"
                strokeLinecap="round"
                className="eterna-wave"
              />
            </svg>
          </div>

          <h1
            id="eterna-heading"
            className="mt-4 font-serif text-[44px] font-semibold leading-none tracking-tight text-[#0C2340] sm:text-[52px] lg:text-[72px] xl:text-[88px]"
          >
            ETERNA
          </h1>

          <h2 className="mt-3 text-h4 font-medium leading-normal text-[#34443D] lg:mt-4 lg:text-h2">
            ผลิตภัณฑ์เสริมอาหาร
          </h2>

          <p className="mt-2 text-lead font-medium text-[#A17A32] lg:text-h4-desktop">
            ทำความรู้จักสารสกัดธรรมชาติ{" "}
            <span className="block lg:inline">
              <strong>6</strong> ชนิดในสูตร ETERNA
            </span>
          </p>

          <div className="mt-4 flex flex-col items-center gap-3 lg:mt-8 lg:flex-row">
            <Button
              href="#ingredients"
              color="blue"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("ingredients")?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
            >
              ดูส่วนประกอบ
            </Button>

            <Button href="https://lin.ee/ok8xRVw" color="blue">
              ดูช่องทางการสั่งซื้อ
              {/* link ไปที่ FAQ ข้อ 5 setเปิดข้อมูลไว้เลย */}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
