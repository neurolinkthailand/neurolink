"use client";

import { useState } from "react";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";

const features = [
  {
    title: "เข้าใจการเปลี่ยนแปลง",
    subtitle: "ของสมอง",
    image: "/images/heuron/brain-health2.png",
    icon: (
      <>
        <path d="M12 18V5a3 3 0 0 0-6-1 4 4 0 0 0-3 6 4 4 0 0 0 1 7 4 4 0 0 0 8 1Z" />
        <path d="M12 18V5a3 3 0 0 1 6-1 4 4 0 0 1 3 6 4 4 0 0 1-1 7 4 4 0 0 1-8 1Z" />
        <path d="M6 8c0 2 2 3 3 3M18 8c0 2-2 3-3 3M7 16c2 0 2-2 2-3M17 16c-2 0-2-2-2-3" />
      </>
    ),
  },
  {
    title: "ติดตามแนวโน้ม",
    subtitle: "ได้อย่างเป็นระบบ",
    image: "/images/heuron/brain-health-monitoring.png",
    icon: (
      <>
        <path d="M3 21h18M5 21v-7h4v7M11 21V10h4v11M17 21V6h4v15" />
        <path d="m3 10 6-5 4 2 7-5M16 2h4v4" />
      </>
    ),
  },
  {
    title: "สนับสนุนการดูแล",
    subtitle: "สมองระยะยาว",
    image: "/images/heuron/brain-health-care.png",
    icon: (
      <>
        <path d="M12 22s9-4 9-12V5l-9-3-9 3v5c0 8 9 12 9 12Z" />
        <path d="m8 12 3 3 5-6" />
      </>
    ),
  },
];

export default function BrainHealth() {
  const [active, setActive] = useState(0);

  return (
    <section
      aria-labelledby="brain-health-heading"
      className="relative isolate overflow-hidden bg-[#073B40] bg-[url('/images/heuron/brain-health-bg-desktop.png')] bg-cover bg-center bg-no-repeat px-5 py-16 sm:px-8 lg:px-10 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-[#073B40] via-[#E5F7F3]/95 via-12% to-transparent lg:via-transparent"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-6 lg:grid-cols-2 lg:gap-x-12 lg:gap-y-0">
        {/* Content */}
        <ScrollReveal className="lg:col-start-2 lg:row-start-1 lg:self-end">
          <div className="text-center lg:text-left">
            <p className="inline-block text-caption font-semibold tracking-[0.18em] text-[#0B3328]">
              WHY BRAIN HEALTH MATTERS
            </p>

            <h2
              id="brain-health-heading"
              className="mt-4 text-h2 font-bold leading-[1.25] tracking-tight text-[#0B3328] lg:text-h2-desktop"
            >
              Understanding
              <br />
              <span className="text-[#168568]">Brain Health Matters</span>
            </h2>

            <div
              aria-hidden="true"
              className="mx-auto mt-5 h-1 w-16 rounded-full bg-linear-to-r from-[#EBD69B] to-[#C9A365] lg:mx-0"
            />

            <div className="mt-6 space-y-4 text-body leading-[1.85] text-[#173E37] lg:text-lead">
              <p>
                สมองมีการเปลี่ยนแปลงตามอายุและปัจจัยด้านสุขภาพต่าง ๆ
                โดยการเปลี่ยนแปลงบางอย่างอาจเกิดขึ้นอย่างค่อยเป็นค่อยไป
              </p>

              <p>
                การมีข้อมูลที่ช่วยให้แพทย์สามารถมองเห็นและติดตามการเปลี่ยนแปลงของสมองได้อย่างเป็นระบบ
                จึงสามารถเป็นอีกหนึ่งเครื่องมือที่ช่วยสนับสนุนการดูแลสุขภาพสมองในระยะยาว
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Interactive Images */}
        <ScrollReveal className="lg:col-start-1 lg:row-span-2 lg:row-start-1">
          <div className="relative mx-auto aspect-square w-full max-w-[420px] lg:max-w-none">
            {features.map((feature, index) => (
              <Image
                key={feature.image}
                src={feature.image}
                alt={`${feature.title}${feature.subtitle}`}
                aria-hidden={active !== index}
                fill
                loading="eager"
                sizes="(min-width: 1024px) 50vw, 100vw"
                className={`object-contain transition-opacity duration-500 motion-reduce:transition-none ${
                  active === index ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </div>
        </ScrollReveal>

        {/* Interactive Features */}
        <ScrollReveal className="lg:col-start-2 lg:row-start-2 lg:self-start">
          <div className="grid grid-cols-3 divide-x divide-[#168568]/25 lg:mt-8">
            {features.map((feature, index) => (
              <button
                key={feature.image}
                type="button"
                aria-pressed={active === index}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") {
                    setActive(index);
                  }
                }}
                onClick={() => setActive(index)}
                className="group flex cursor-pointer flex-col items-center px-1 text-center sm:px-3"
              >
                <span
                  className={`flex size-14 items-center justify-center rounded-full transition-all duration-300 motion-reduce:transition-none lg:size-18 ${
                    active === index
                      ? "bg-[#FFF4D5]/80 ring-2 ring-[#EBD69B] shadow-[0_0_24px_#EBD69B]"
                      : "bg-[#BCE7DF]/60 shadow-[0_0_16px_#FFFFFF]"
                  }`}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="size-7 text-[#07583F] lg:size-9"
                  >
                    {feature.icon}
                  </svg>
                </span>

                <span className="mt-3 text-caption font-medium leading-[1.5] text-[#0B3328] lg:text-body">
                  {feature.title}
                  <br />
                  {feature.subtitle}
                </span>

                <span
                  aria-hidden="true"
                  className={`mt-3 h-1 w-12 rounded-full bg-linear-to-r from-[#EBD69B] to-[#C9A365] transition-opacity duration-300 motion-reduce:transition-none ${
                    active === index ? "opacity-100" : "opacity-0"
                  }`}
                />
              </button>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
