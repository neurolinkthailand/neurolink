"use client";

import { useRef } from "react";
import Image from "next/image";
import { Quote, UserRound } from "lucide-react";
import SwipeHint from "@/components/SwipeHint";

type Testimonial = {
  name: string;
  quote: string;
  image?: string;
};

const testimonials: Testimonial[] = [];

export default function EternaTestimonials() {
  const trackRef = useRef<HTMLDivElement>(null);
  const isPreview = testimonials.length === 0;

  if (isPreview && process.env.NODE_ENV === "production") return null;

  const items = isPreview
    ? Array.from({ length: 3 }, () => null)
    : testimonials;

  return (
    <section
      id="testimonials"
      aria-labelledby="eterna-testimonials-heading"
      className="relative overflow-hidden bg-white bg-[url('/images/eterna/testimonials-mobile.png')] bg-cover bg-center bg-no-repeat px-5 py-16 sm:px-8 lg:bg-[url('/images/eterna/testimonials-desktop.png')] lg:px-14 lg:py-24 xl:px-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <p className="text-caption font-semibold tracking-[0.2em] text-brand">
            REAL EXPERIENCES
          </p>

          <h2
            id="eterna-testimonials-heading"
            className="mt-2 text-h2 font-bold leading-tight text-brand lg:text-h2-desktop"
          >
            ประสบการณ์จากผู้ใช้ ETERNA
          </h2>

          <p className="mt-3 text-body text-muted lg:text-lead">
            เสียงตอบรับจากผู้ที่เลือกดูแลสุขภาพด้วย ETERNA
          </p>
        </div>

        <div className="relative mt-10">
          <div
            ref={trackRef}
            role="region"
            aria-label="ประสบการณ์จากผู้ใช้ ETERNA"
            tabIndex={0}
            className="grid snap-x snap-mandatory auto-cols-[100%] grid-flow-col gap-5 overflow-x-auto overscroll-x-contain pb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:auto-cols-[calc((100%-1.25rem)/2)] lg:auto-cols-[calc((100%-2.5rem)/3)]"
          >
            {items.map((item, index) => (
              <article
                key={index}
                className="flex min-h-64 snap-start flex-col rounded-3xl border border-outline bg-white p-6 shadow-sm lg:p-8"
              >
                <Quote
                  className="size-10 fill-brand-accent text-brand-accent"
                  aria-hidden="true"
                />

                {item ? (
                  <blockquote className="mt-5 flex-1 text-body leading-[1.9] text-ink">
                    {item.quote}
                  </blockquote>
                ) : (
                  <div className="mt-5 flex-1 space-y-3" aria-hidden="true">
                    <div className="h-3 rounded-full bg-outline" />
                    <div className="h-3 w-11/12 rounded-full bg-outline" />
                    <div className="h-3 w-2/3 rounded-full bg-outline" />
                  </div>
                )}

                <div className="mt-6 flex items-center gap-4 border-t border-outline pt-5">
                  {item?.image ? (
                    <Image
                      src={item.image}
                      alt=""
                      width={56}
                      height={56}
                      className="size-14 rounded-full object-cover"
                    />
                  ) : (
                    <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-brand-accent/20">
                      <UserRound
                        className="size-7 text-brand"
                        aria-hidden="true"
                      />
                    </div>
                  )}

                  {item ? (
                    <p className="text-body font-semibold text-brand">
                      {item.name}
                    </p>
                  ) : (
                    <div className="flex-1 space-y-2" aria-hidden="true">
                      <div className="h-3 w-2/3 rounded-full bg-outline" />
                      <div className="h-3 w-1/2 rounded-full bg-outline" />
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>

          <SwipeHint
            trackRef={trackRef}
            enabled={items.length > 1}
            label="เลื่อนดูประสบการณ์ถัดไป"
          />
        </div>

        {isPreview && (
          <p className="mt-3 text-center text-caption text-muted">
            อยู่ระหว่างจัดเตรียมข้อมูลจากผู้ใช้จริง
          </p>
        )}
      </div>
    </section>
  );
}