"use client";

import { useEffect, useRef } from "react";
import {
  Plus,
  ExternalLink,
  MapPin,
  Phone,
  Store,
  ChevronRight,
} from "lucide-react";

const faqs = [
  {
    question: "รับประทานอย่างไร และหนึ่งขวดใช้ได้กี่วัน?",
    answer:
      "รับประทานวันละ 1 แคปซูลหลังอาหารมื้อใดก็ได้ หนึ่งขวดบรรจุ 30 แคปซูล รับประทานได้ 30 วัน",
  },
  {
    question: "มีใครที่ไม่ควรทาน ETERNA ไหม?",
    answer:
      "เด็กและสตรีมีครรภ์ไม่ควรรับประทาน\nข้อมูลสำหรับผู้แพ้อาหาร: ผลิตภัณฑ์มีส่วนประกอบจากถั่วเหลือง",
  },
  {
    question: "ถ้าทานยาหรืออาหารเสริมอยู่ ทาน ETERNA ด้วยได้ไหม?",
    answer:
      "ถ้าทานยาหรืออาหารเสริมอื่นอยู่ แนะนำให้นำฉลาก ETERNA ไปปรึกษาแพทย์หรือเภสัชกรก่อนเริ่มทาน",
  },
  {
    question: "ETERNA มีเลข อย. ไหม?",
    answer: "มี เลขสารบบอาหารที่ระบุบนฉลากคือ 71-1-02462-5-0509",
  },
  {
    question: "สั่งซื้อ ETERNA ได้ที่ไหน?",
    answer:
      "สั่งออนไลน์หรือซื้อที่ร้านได้ เลือกช่องทางสั่งซื้อหรือดูแผนที่ร้านที่มีจำหน่ายด้านล่างได้เลย",
    purchase: true,
  },
  {
    question: "ร้านค้าที่มีจำหน่าย",
    answer: "",
    stores: true,
  },
];

const onlineChannels = [
  { name: "LINE @Neurolink", href: "https://lin.ee/ok8xRVw" },
  { name: "Facebook", href: "https://www.facebook.com/share/1Evv9rLuXT/" },
  { name: "TikTok", href: "https://www.tiktok.com/@eternaherb" },
  {
    name: "Lazada",
    href: "https://s.lazada.co.th/s.Z8iqGC?c=r&t=p-iHk0WUt-s2FDAHY4",
  },
];

const storeGroups = [
  {
    region: "ภาคกลาง",
    stores: [
      {
        name: "ร้านสบายใจ",
        location: "สาขาแฟชั่นไอส์แลนด์",
        phone: "088-022-1813",
        map: "https://maps.app.goo.gl/35aDCXi1wf6SJpTe8",
      },
      {
        name: "ร้านสบายใจ",
        location: "สาขาพาราไดซ์ พาร์ค",
        phone: "088-022-1812",
        map: "https://maps.app.goo.gl/upghe39dwg4jx9iG7",
      },
      {
        name: "ร้านสบายใจ",
        location: "สาขาโลตัส บางใหญ่",
        phone: "",
        map: "https://maps.app.goo.gl/d26d3E9KrmdaDvd26",
      },
      {
        name: "บีเจพลัสคลินิก",
        location: "จ.นครนายก",
        phone: "061-616-1528",
        map: "https://maps.app.goo.gl/ZrSRUREpqN7R22My9?g_st=ic",
      },
    ],
  },
  {
    region: "ภาคเหนือ",
    stores: [
      {
        name: "Urban Green Pharmacy",
        location: "จ.เชียงใหม่",
        phone: "062-256-6624",
        map: "https://maps.app.goo.gl/DUcrw5dwzidXNHhG9",
      },
    ],
  },
  {
    region: "ภาคใต้",
    stores: [
      {
        name: "โรงเรียนสอนนวดบ้านตาล ไฮ-เลเวล เวลเนส",
        location: "จ.ชุมพร",
        phone: "",
        map: "",
      },
      {
        name: "วิสาหกิจชุมชนกล้วยบ้านก้อง",
        location: "จ.ชุมพร",
        phone: "089-652-1978",
        map: "https://maps.app.goo.gl/cnUkfYKVXcizYCUi7",
      },
      {
        name: "วิสาหกิจชุมชนโกโก้ระนอง",
        location: "จ.ระนอง",
        phone: "085-542-6492",
        map: "https://maps.app.goo.gl/Dd2xtQZmwLnxJhHd6",
      },
    ],
  },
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
          {faqs.map(({ question, answer, purchase, stores }) => (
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
                {answer && <p className="whitespace-pre-line">{answer}</p>}

                {purchase && (
                  <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
                    {onlineChannels.map(({ name, href }) => (
                      <a
                        key={name}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 rounded-xl border border-[#B8CEE3] bg-white px-3 py-3 text-center text-caption font-semibold text-[#1B5186] transition-colors hover:border-[#1B5186] hover:bg-[#EAF2FA] lg:text-body"
                      >
                        {name}
                        <ExternalLink
                          aria-hidden="true"
                          className="size-4 shrink-0"
                        />
                      </a>
                    ))}
                  </div>
                )}

                {stores && (
                  <div className="space-y-6">
                    {storeGroups.map(({ region, stores }) => (
                      <div key={region}>
                        <div className="mb-3 flex items-center gap-3">
                          <h4 className="shrink-0 text-body font-semibold text-[#1B5186]">
                            {region}
                          </h4>

                          <div className="h-px flex-1 bg-[#C6A052]/40" />
                        </div>

                        <div className="grid gap-3 lg:grid-cols-2">
                          {stores.map(({ name, location, phone, map }) => (
                            <div
                              key={`${name}-${location}`}
                              className="flex items-center gap-3 rounded-xl border border-[#B8CEE3] bg-white p-3"
                            >
                              <div className="flex size-14 shrink-0 items-center justify-center rounded-lg bg-[#EAF2FA] text-[#1B5186]">
                                <Store aria-hidden="true" className="size-7" />
                              </div>

                              <div className="min-w-0 flex-1">
                                <p className="text-body font-semibold leading-snug text-[#1B5186]">
                                  {name}
                                </p>

                                <p className="mt-1 text-caption text-slate-600">
                                  {location}
                                </p>

                                {phone && (
                                  <a
                                    href={`tel:${phone.replaceAll("-", "")}`}
                                    className="mt-1 inline-flex items-center gap-1.5 text-caption text-[#1B5186] hover:underline"
                                  >
                                    <Phone
                                      aria-hidden="true"
                                      className="size-3.5"
                                    />
                                    {phone}
                                  </a>
                                )}
                              </div>

                              {map && (
                                <a
                                  href={map}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  aria-label={`ดูแผนที่ ${name} ${location}`}
                                  className="flex shrink-0 items-center gap-1 rounded-lg p-2 text-[#1B5186] transition-colors hover:bg-[#EAF2FA]"
                                >
                                  <MapPin
                                    aria-hidden="true"
                                    className="size-5"
                                  />
                                  <ChevronRight
                                    aria-hidden="true"
                                    className="size-4"
                                  />
                                </a>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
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
