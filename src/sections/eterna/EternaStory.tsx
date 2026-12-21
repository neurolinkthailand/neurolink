"use client";

import Image from "next/image";
import { UserRound, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const doctorImage: string | null = null;

export default function EternaStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const [revealed, setRevealed] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      const frame = requestAnimationFrame(() => {
        setRevealed(true);
      });

      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        setRevealed(true);
        observer.disconnect();
      },
      {
        threshold: 0,
        rootMargin: "0px 0px -60% 0px",
      },
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="story"
      aria-labelledby="eterna-story-heading"
      className="relative isolate min-h-[max(calc(100svh-80px),218vw)] overflow-hidden bg-white bg-[url('/images/eterna/story-mobile.png')] bg-contain bg-top bg-no-repeat px-5 pb-12 pt-4 sm:px-8 lg:flex lg:min-h-[56.25vw] lg:items-center lg:bg-[url('/images/eterna/story-desktop.png')] lg:bg-[length:100%_auto] lg:bg-bottom lg:px-14 lg:py-10 xl:min-h-[calc(100svh-80px)] xl:px-24"
    >
      {/* Background Transition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-12 bg-linear-to-b from-white to-transparent lg:h-20"
      />

      {/* Main Layout */}
      <div className="mx-auto grid w-full max-w-7xl items-center gap-6 lg:grid-cols-2 lg:gap-16">
        {/* Doctor Profile */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-lg lg:-translate-x-10 lg:-translate-y-12">
          {/* Doctor Image */}
          <div
            className={`relative mx-auto flex aspect-square w-full max-w-xs items-end justify-center transition-[opacity,translate] duration-1200 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none lg:max-w-md ${
              revealed ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            {doctorImage ? (
              <Image
                src={doctorImage}
                alt="ดร. ฮวัง บยองยูล"
                fill
                sizes="(min-width: 1024px) 448px, 320px"
                className="object-contain object-bottom"
              />
            ) : (
              <div className="flex size-44 items-center justify-center self-center rounded-full border border-white/80 bg-white/25 text-[#1B5186]/35 lg:size-64">
                <UserRound
                  aria-hidden="true"
                  className="size-24 lg:size-32"
                  strokeWidth={1}
                />
              </div>
            )}
          </div>

          {/* Doctor Name Card */}
          <div
            className={`relative z-10 mx-auto -mt-12 w-fit max-w-full transition-transform delay-500 duration-700 ease-out motion-reduce:transition-none lg:-mt-20 ${
              revealed ? "transform-none" : "transform-[translateY(12px)]"
            }`}
          >
            <div className="relative isolate overflow-hidden rounded-2xl border border-white/90 bg-linear-to-br from-white/40 via-sky-50/20 to-sky-200/25 px-7 py-3 text-center shadow-[0_8px_24px_rgba(27,81,134,0.12),inset_0_1px_1px_rgba(255,255,255,0.9)] backdrop-blur-sm lg:px-10 lg:py-4">
              {/* Static Glass Reflection */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-5 top-0 h-px bg-linear-to-r from-transparent via-white to-transparent"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-8 -top-10 size-24 rounded-full bg-white/40 blur-xl"
              />

              <div
                aria-hidden="true"
                className="mx-auto mb-2 h-px w-10 bg-linear-to-r from-transparent via-[#C6A052] to-transparent"
              />

              <h3 className="relative text-h4 font-semibold tracking-tight text-[#0C2340] lg:text-h4-desktop">
                ดร. ฮวัง บยองยูล
              </h3>

              <p className="relative mt-1 text-caption font-medium text-[#1B5186]">
                แพทย์แผนเกาหลี
              </p>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-6 bottom-0 h-px bg-linear-to-r from-transparent via-[#C6A052]/60 to-transparent"
              />
            </div>
          </div>
        </div>

        {/* Story Content */}
        <div
          className={`relative isolate text-center transition-[opacity,translate] delay-700 duration-1000 ease-out motion-reduce:translate-0 motion-reduce:opacity-100 motion-reduce:transition-none lg:text-left ${
            revealed
              ? "translate-0 opacity-100"
              : "translate-y-5 opacity-0 lg:translate-x-5 lg:translate-y-0"
          }`}
        >
          {/* Reading Area */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-5 -inset-y-4 -z-10 bg-white/90 blur-lg lg:bg-white/60"
          />

          <p className="text-caption font-semibold tracking-[0.2em] text-[#1B5186]">
            THE STORY BEHIND ETERNA
          </p>

          <h2
            id="eterna-story-heading"
            className="mt-3 text-h2 font-bold leading-tight text-[#0C2340] lg:text-h2-desktop"
          >
            ที่มาของสูตร ETERNA
          </h2>

          {/* Gold Accent */}
          <div
            aria-hidden="true"
            className="mx-auto mt-4 h-0.5 w-12 rounded-full bg-[#C6A052] lg:mx-0"
          />

          <div className="mt-5 space-y-4 text-body leading-relaxed text-ink lg:text-lead">
            <p>
              ดร. ฮวัง บยองยูล แพทย์แผนเกาหลี พัฒนาสูตร ETERNA
              จากแนวคิดการนำสารสกัดจากพืชมาใช้ในการดูแลสุขภาพในชีวิตประจำวัน
              ปัจจุบัน ETERNA เป็นผลิตภัณฑ์เสริมอาหารที่มีสารสกัดจากพืช 6 ชนิด
            </p>

            <p
              id="eterna-story-more"
              className={expanded ? "block" : "hidden lg:block"}
            >
              ที่ NeuroLink
              เราเชื่อว่าการดูแลสุขภาพในระยะยาวเริ่มจากสิ่งที่ทำได้ทุกวัน
              เราจึงเลือกนำเสนอ ETERNA ผลิตภัณฑ์เสริมอาหารจากสารสกัดพืช 6 ชนิด
              สำหรับคนที่อยากเริ่มดูแลตัวเองอย่างสม่ำเสมอ ให้ ETERNA
              เป็นส่วนหนึ่งของกิจวัตรดูแลสุขภาพของคุณ
            </p>
          </div>

          {/* Mobile / Tablet Read More */}
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls="eterna-story-more"
            onClick={() => setExpanded((value) => !value)}
            className="mx-auto mt-4 inline-flex min-h-11 items-center justify-center gap-2 text-caption font-semibold text-[#1B5186] transition-colors hover:text-[#3975A8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B5186] lg:hidden"
          >
            {expanded ? "อ่านน้อยลง" : "อ่านเพิ่มเติม"}

            <ChevronDown
              aria-hidden="true"
              size={18}
              className={`transition-transform duration-300 motion-reduce:transition-none ${
                expanded ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>
      </div>
    </section>
  );
}
