"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export default function EternaStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const threshold = window.matchMedia("(min-width: 1024px)").matches
      ? 0.65
      : 0.8;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < threshold) return;

        setRevealed(true);
        observer.disconnect();
      },
      { threshold },
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="story"
      aria-labelledby="eterna-story-heading"
      data-revealed={revealed}
      className="eterna-story relative isolate min-h-[max(calc(100svh-80px),218vw)] overflow-hidden bg-white bg-[url('/images/eterna/story-mobile.png')] bg-cover bg-center bg-no-repeat px-5 pb-28 pt-12 sm:px-8 lg:flex lg:min-h-[56.25vw] lg:items-center lg:bg-[url('/images/eterna/story-desktop.png')] lg:bg-[length:100%_auto] lg:bg-bottom lg:px-14 lg:py-10 xl:min-h-[calc(100svh-80px)] xl:px-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-12 bg-linear-to-b from-white to-transparent lg:h-20"
      />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-6 lg:grid-cols-2 lg:gap-16">
        <Image
          src="/images/eterna/story-capsule.png"
          alt="แคปซูล ETERNA"
          width={800}
          height={800}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="eterna-story-capsule mx-auto h-auto w-full max-w-[560px] lg:max-w-[640px]"
        />

        <div className="eterna-story-content text-center lg:text-left">
          <p className="text-caption font-semibold tracking-[0.2em] text-brand">
            THE STORY BEHIND ETERNA
          </p>

          <h2
            id="eterna-story-heading"
            className="mt-4 text-h2 font-bold text-brand lg:text-h2-desktop"
          >
            ที่มาของสูตร ETERNA
          </h2>

          <p className="mt-4 text-body leading-[1.8] text-ink lg:mt-6 lg:text-lead lg:leading-[1.9]">
            ETERNA พัฒนาขึ้นภายใต้แนวคิดการดูแลสุขภาพสมองอย่างต่อเนื่อง
            โดยคัดเลือกสารสกัดและส่วนประกอบสำคัญจากสมุนไพรธรรมชาติ
            เพื่อเป็นส่วนหนึ่งของการดูแลสุขภาพในชีวิตประจำวัน
          </p>
        </div>
      </div>
    </section>
  );
}
