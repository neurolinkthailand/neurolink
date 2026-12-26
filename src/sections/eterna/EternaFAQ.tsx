"use client";

import { useEffect, useRef } from "react";
import { Plus, ExternalLink } from "lucide-react";

const faqs = [
  {
    question: "รับประทานอย่างไร และหนึ่งขวดใช้ได้กี่วัน?",
    answer:
      "รับประทานวันละ 1 แคปซูลหลังอาหารมื้อใดก็ได้ หนึ่งขวดบรรจุ 30 แคปซูล รับประทานได้ 30 วัน",
  },
  {
    question: "ใครไม่ควรรับประทาน และมีถั่วเหลืองไหม?",
    answer:
      "เด็กและสตรีมีครรภ์ไม่ควรรับประทาน ผลิตภัณฑ์มีส่วนประกอบจากถั่วเหลือง",
  },
  {
    question: "รับประทานร่วมกับยาหรืออาหารเสริมอื่นได้ไหม?",
    answer:
      "หากใช้ยาหรือผลิตภัณฑ์เสริมอาหารอื่นอยู่ ควรนำฉลาก ETERNA ไปปรึกษาแพทย์หรือเภสัชกรก่อนรับประทาน",
  },
  {
    question: "เลข อย. ของ ETERNA คืออะไร?",
    answer: "เลขสารบบอาหารที่ระบุบนฉลากคือ 71-1-02462-5-0509",
  },
  {
    question: "สั่งซื้อ ETERNA ได้ที่ไหน?",
    answer: "สอบถามราคาและสั่งซื้อได้ทาง LINE @Neurolink",
    purchase: true,
  },
];

const onlineChannels = [
  { name: "LINE @Neurolink", href: "https://lin.ee/ok8xRVw" },
  { name: "Facebook", href: "" },
  { name: "TikTok", href: "" },
  { name: "Lazada", href: "" },
];

export default function EternaFAQ() {
  const purchaseRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const openPurchase = () => {
      const target = purchaseRef.current;

      if (!target) return;

      target.open = true;

      requestAnimationFrame(() => {
        target.scrollIntoView({
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
            .matches
            ? "instant"
            : "smooth",
          block: "center",
        });
      });
    };

    window.addEventListener("eterna:open-purchase-faq", openPurchase);

    return () => {
      window.removeEventListener("eterna:open-purchase-faq", openPurchase);
    };
  }, []);

  return (
    <section
      id="faq"
      aria-labelledby="eterna-faq-heading"
      className="bg-white px-5 py-16 sm:px-8 lg:px-14 lg:py-24 xl:px-24"
    >
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <p className="text-caption font-semibold tracking-[0.2em] text-[#1B5186]">
            FREQUENTLY ASKED QUESTIONS
          </p>

          <h2
            id="eterna-faq-heading"
            className="mt-2 text-h2 font-bold leading-tight text-[#1B5186] lg:text-h2-desktop"
          >
            คำถามที่พบบ่อย
          </h2>

          <p className="mt-3 text-body text-slate-500 lg:text-lead">
            ทำความรู้จัก ETERNA ให้มากยิ่งขึ้น
          </p>
        </div>

        <div className="mt-10 space-y-3">
          {faqs.map(({ question, answer, purchase }) => (
            <details
              key={question}
              ref={purchase ? purchaseRef : undefined}
              name="eterna-faq"
              className="group overflow-hidden rounded-xl border border-[#D5E5F5] bg-white open:border-[#B8CEE3] open:bg-[#F3F8FD]"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 text-body font-semibold text-[#1B5186] transition-colors hover:bg-[#EAF2FA] lg:px-6 lg:text-lead [&::-webkit-details-marker]:hidden">
                {question}

                <Plus
                  className="size-6 shrink-0 transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </summary>

              <div className="px-5 pb-5 text-body text-[#0C2340] lg:px-6">
                <p>{answer}</p>

                {purchase && (
                  <div className="mt-6">
                    <h3 className="text-h4 font-semibold text-[#1B5186]">
                      สั่งซื้อออนไลน์
                    </h3>

                    <div className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
                      {onlineChannels.map(({ name, href }) => {
                        const channelClass =
                          "flex items-center justify-center gap-2 rounded-xl border border-[#B8CEE3] bg-white px-3 py-3 text-center text-caption font-semibold text-[#1B5186] lg:text-body";

                        return href ? (
                          <a
                            key={name}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`${channelClass} transition-colors hover:border-[#1B5186] hover:bg-[#EAF2FA]`}
                          >
                            {name}
                            <ExternalLink
                              aria-hidden="true"
                              className="size-4 shrink-0"
                            />
                          </a>
                        ) : (
                          <span
                            key={name}
                            aria-disabled="true"
                            className={`${channelClass} opacity-50`}
                          >
                            {name}
                          </span>
                        );
                      })}
                    </div>

                    <div className="my-6 border-t border-[#C6A052]/50" />

                    <h3 className="text-h4 font-semibold text-[#1B5186]">
                      ร้านค้าที่มีจำหน่าย
                    </h3>

                    <p className="mt-3 text-body text-slate-500">
                      สอบถามข้อมูลร้านค้าผ่าน LINE @Neurolink
                    </p>
                  </div>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
