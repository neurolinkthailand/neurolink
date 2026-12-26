"use client";

import { useRef } from "react";
import Image from "next/image";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import SwipeHint from "@/components/SwipeHint";

const imagePath = "/images/eterna/testimonials";

const testimonials = [
  {
    name: "อัจจนา หอมละออ",
    image: "user1.png",
    quote:
      "ก่อนหน้านี้พี่นอนหลับยากค่ะ บางคืนตีหนึ่งตีสองก็ยังไม่หลับ ช่วงที่ลองทาน ETERNA พี่สังเกตว่าตัวเองหลับเร็วขึ้น บางคืนก็หลับได้ตั้งแต่หัวค่ำ พอเห็นความเปลี่ยนแปลงกับตัวเอง พี่เลยส่งให้คนใกล้ตัวลองด้วยค่ะ",
  },
  {
    name: "Jeong Uk Lee (จองอุก อี)",
    image: "user2.png",
    quote:
      "ยิ่งโตขึ้น ผมยิ่งรู้สึกว่าการดูแลสุขภาพสำคัญขึ้นเรื่อย ๆ ที่ชอบตัวนี้เพราะทานง่าย ไม่ยุ่งยาก อยากแข็งแรงและใช้ชีวิตได้เต็มที่ แม้อายุจะมากขึ้นครับ",
  },
  {
    name: "ฮวัง บยองยูล K.M.D.",
    image: "user3.png",
    quote:
      "ผมพัฒนา ETERNA จากสารสกัดธรรมชาติ 5 ชนิด ตั้งใจให้เป็นสูตรสำหรับดูแลสุขภาพในระยะยาว ทั้งเรื่องความอ่อนล้า ระบบภูมิคุ้มกัน และการดูแลในระดับเซลล์ครับ",
  },
  {
    name: "พล.ท.ปริญญา ฉายดิลก",
    image: "user4.png",
    quote:
      "ผมเกษียณจากราชการมา 6 ปี ทาน ETERNA ทุกคืนก่อนนอน ตื่นมารู้สึกสดชื่น ยังไปประชุมสภาและออกรอบกอล์ฟได้อาทิตย์ละ 3 วันสบายๆ ครับ",
  },
];

const arrowClass =
  "flex size-10 items-center justify-center rounded-full border border-[#B8CEE3] bg-white text-[#1B5186] shadow-sm transition-colors hover:bg-[#1B5186] hover:text-white";

export default function EternaTestimonials() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: number) => {
    const track = trackRef.current;
    const card = track?.firstElementChild;

    if (!track || !card) return;

    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;

    track.scrollBy({
      left: direction * (card.getBoundingClientRect().width + gap),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  };

  return (
    <section
      id="testimonials"
      aria-labelledby="eterna-testimonials-heading"
      className="relative overflow-hidden bg-white px-5 py-10 sm:px-8 lg:px-14 lg:py-8 xl:px-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="text-center">
          <p className="text-caption font-semibold tracking-[0.2em] text-[#1B5186]">
            REAL EXPERIENCES
          </p>

          <h2
            id="eterna-testimonials-heading"
            className="mt-2 text-h2 font-bold leading-tight text-[#1B5186] lg:text-h2-desktop"
          >
            ประสบการณ์จากผู้ใช้ ETERNA
          </h2>

          <p className="mt-2 text-body text-muted lg:text-lead">
            เสียงตอบรับจากผู้ที่เลือกดูแลสุขภาพด้วย ETERNA
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative mt-6">
          <div
            ref={trackRef}
            role="region"
            aria-label="ประสบการณ์จากผู้ใช้ ETERNA"
            tabIndex={0}
            className="grid snap-x snap-mandatory auto-cols-[100%] grid-flow-col gap-5 overflow-x-auto overscroll-x-contain pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:auto-cols-[calc((100%-1.25rem)/2)] lg:auto-cols-[calc((100%-2.5rem)/3)]"
          >
            {testimonials.map(({ name, image, quote }) => (
              <article
                key={name}
                className="flex snap-start flex-col overflow-hidden rounded-3xl border border-[#B8CEE3] bg-white shadow-sm"
              >
                {/* Portrait */}
                <div className="relative h-56 overflow-hidden bg-linear-to-b from-white to-[#D5E5F5] lg:h-52">
                  <Image
                    src={`${imagePath}/${image}`}
                    alt={name}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-contain object-bottom"
                  />
                </div>

                {/* Testimonial Content */}
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lead font-semibold leading-snug text-[#1B5186]">
                    {name}
                  </h3>

                  <div className="mt-3 h-px bg-[#C6A052]/30" />

                  <Quote
                    className="mt-3 size-6 fill-[#C6A052] text-[#C6A052]"
                    aria-hidden="true"
                  />

                  <blockquote className="mt-2 flex-1 text-body leading-relaxed text-[#0C2340]">
                    {quote}
                  </blockquote>
                </div>
              </article>
            ))}
          </div>

          <SwipeHint
            trackRef={trackRef}
            enabled={testimonials.length > 1}
            label="เลื่อนดูประสบการณ์ถัดไป"
          />

          {/* Desktop Navigation */}
          <div className="mt-2 hidden items-center justify-center gap-3 lg:flex">
            <button
              type="button"
              aria-label="ดูประสบการณ์ก่อนหน้า"
              onClick={() => scroll(-1)}
              className={arrowClass}
            >
              <ChevronLeft className="size-5" />
            </button>

            <button
              type="button"
              aria-label="ดูประสบการณ์ถัดไป"
              onClick={() => scroll(1)}
              className={arrowClass}
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
