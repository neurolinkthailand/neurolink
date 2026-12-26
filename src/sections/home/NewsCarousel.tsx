"use client";

import { useRef, useState } from "react";
import type { Insight } from "@/types/insight";
import Button from "@/components/Button";
import SwipeHint from "@/components/SwipeHint";

type NewsCarouselProps = {
  articles: Insight[];
};

export default function NewsCarousel({ articles }: NewsCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const hasMultiple = articles.length > 1;

  function goTo(index: number) {
    const track = trackRef.current;

    if (!track || index < 0 || index >= articles.length) return;

    track.scrollTo({
      left: index * track.clientWidth,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }

  return (
    <div className="mt-6 lg:mt-9">
      {/* Desktop Navigation */}
      {hasMultiple && (
        <div className="mb-5 hidden items-center justify-end gap-3 md:flex">
          <span className="mr-2 text-caption tabular-nums text-muted">
            {String(active + 1).padStart(2, "0")} /{" "}
            {String(articles.length).padStart(2, "0")}
          </span>

          {[-1, 1].map((direction) => (
            <button
              key={direction}
              type="button"
              aria-label={direction === -1 ? "ข่าวก่อนหน้า" : "ข่าวถัดไป"}
              disabled={
                direction === -1 ? active === 0 : active === articles.length - 1
              }
              onClick={() => goTo(active + direction)}
              className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-brand text-brand transition-colors hover:bg-brand hover:text-white disabled:cursor-default disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-brand"
            >
              {direction === -1 ? "←" : "→"}
            </button>
          ))}
        </div>
      )}

      {/* News Carousel */}
      <div className="relative overflow-hidden rounded-2xl">
        <div
          ref={trackRef}
          role="region"
          aria-label="ข่าวสารบริษัท"
          tabIndex={0}
          onScroll={(event) => {
            const track = event.currentTarget;
            const index = Math.round(track.scrollLeft / track.clientWidth);

            setActive(Math.max(0, Math.min(index, articles.length - 1)));
          }}
          className="relative flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {articles.map((article) => (
            <article
              key={article.id}
              className="w-full shrink-0 snap-start overflow-hidden rounded-2xl border border-outline bg-white md:grid md:grid-cols-[1.15fr_1fr]"
            >
              {/* Cover Image */}
              <div className="relative aspect-16/10 overflow-hidden bg-[#F2F8F4] md:aspect-auto md:min-h-90">
                {article.coverImage ? (
                  <img
                    src={article.coverImage}
                    alt={article.imageAlt}
                    loading="lazy"
                    className="absolute inset-0 size-full object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center bg-linear-to-br from-white via-[#EAF4EE] to-[#DDEFE5]">
                    <span className="text-h4-desktop font-semibold tracking-widest text-brand">
                      NEUROLINK AI
                    </span>
                  </div>
                )}
              </div>

              {/* News Content */}
              <div className="flex flex-col justify-center p-6 md:p-8 lg:p-12">
                <p className="text-caption font-semibold tracking-[0.14em] text-[#398366]">
                  COMPANY NEWS
                </p>

                {article.publishedAt && (
                  <time
                    dateTime={article.publishedAt}
                    className="mt-2 text-caption text-muted"
                  >
                    {new Intl.DateTimeFormat("th-TH", {
                      dateStyle: "long",
                      timeZone: "Asia/Bangkok",
                    }).format(new Date(article.publishedAt))}
                  </time>
                )}

                <h3 className="mt-4 text-h4 font-bold leading-[1.4] text-brand lg:text-h2">
                  {article.title}
                </h3>

                <div
                  aria-hidden="true"
                  className="mt-4 h-0.5 w-12 bg-brand-accent"
                />

                <p className="mt-4 text-body leading-[1.8] text-muted">
                  {article.excerpt}
                </p>

                {/* <p>
                  Neurolink AI พาผู้บริหาร Heuron จากเกาหลีใต้
                  เยี่ยมชมการติดตั้ง Heuron AD ณ โรงพยาบาลวิภาวดี และ V
                  Precision Clinic เสริมการดูแลสุขภาพสมองด้วย AI ร่วมกับ MRI Dr.
                  Donghoon Shin ผู้บริหารบริษัท Heuron จากสาธารณรัฐเกาหลีใต้
                  พร้อมคณะ
                  เข้าเยี่ยมชมการติดตั้งเทคโนโลยีปัญญาประดิษฐ์สำหรับวิเคราะห์ภาพสมอง
                  Heuron AD ณ โรงพยาบาลวิภาวดี และ V Precision Clinic
                  โดยได้รับเกียรติจาก พันโท นายแพทย์ธรณัส กระต่ายทอง
                  ผู้อำนวยการฝ่ายการแพทย์ (Chief Medical Officer: CMO) V
                  Precision Clinic ให้การต้อนรับและนำเยี่ยมชม ในการนี้ นายภรัณยู
                  ฉายดิลก และนายวรรธนสกล รักปทุม กรรมการบริหาร บริษัท
                  นิวโรลิงก์เอไอ จำกัด
                  ร่วมนำเสนอแนวทางการให้บริการตรวจสุขภาพสมอง (Brain Health)
                  ซึ่งผสานการตรวจด้วยเครื่องสร้างภาพด้วยสนามแม่เหล็กไฟฟ้า หรือ
                  MRI เข้ากับการวิเคราะห์ภาพด้วยปัญญาประดิษฐ์
                  เพื่อสนับสนุนแพทย์ในการประเมินโครงสร้างสมองและนำข้อมูลมาประกอบการวางแผนดูแลสุขภาพรายบุคคล
                  Heuron AD เป็นซอฟต์แวร์ที่ใช้ปัญญาประดิษฐ์ช่วยวิเคราะห์ภาพ MRI
                  สมอง
                  โดยสามารถแบ่งส่วนโครงสร้างสมองและวิเคราะห์การฝ่อของสมองเชิงปริมาณ
                  พร้อมเปรียบเทียบกับข้อมูลอ้างอิงตามช่วงอายุ
                  ตลอดจนแสดงผลในรูปแบบรายงานที่ช่วยให้แพทย์อธิบายผลการตรวจและติดตามผู้รับบริการได้สะดวกยิ่งขึ้น
                  เทคโนโลยีดังกล่าวจึงเป็นเครื่องมือสนับสนุนการประเมินความเปลี่ยนแปลงของสมอง
                  และช่วยประกอบการคัดกรองโรคทางระบบประสาทเสื่อม
                  รวมถึงโรคอัลไซเมอร์ โดยแพทย์จะพิจารณาผลร่วมกับประวัติ อาการ
                  และการตรวจทางคลินิก
                  การเยี่ยมชมครั้งนี้เป็นโอกาสในการแลกเปลี่ยนความรู้ระหว่างผู้พัฒนาเทคโนโลยีจากเกาหลีใต้
                  ทีมแพทย์ และผู้ให้บริการในประเทศไทย เกี่ยวกับการประยุกต์ใช้ AI
                  ร่วมกับภาพ MRI ในบริการตรวจสุขภาพสมอง
                  เพื่อสนับสนุนการดูแลสุขภาพเชิงป้องกันและการติดตามสุขภาพสมองอย่างเป็นระบบ
                </p> */}

                <Button
                  href={`/insights/${article.slug}`}
                  variant="outline"
                  className="mt-6"
                >
                  อ่านข่าวเพิ่มเติม
                </Button>
              </div>
            </article>
          ))}
        </div>

        {/* Mobile Swipe Hint */}
        <SwipeHint
          trackRef={trackRef}
          enabled={hasMultiple}
          label="เลื่อนดูข่าวถัดไป"
        />
      </div>
    </div>
  );
}
