import { Plus } from "lucide-react";

const faqs = [
  {
    question: "ETERNA คืออะไร?",
    answer:
      "ETERNA คือผลิตภัณฑ์เสริมอาหารที่มีส่วนประกอบจากสารสกัดธรรมชาติ 6 ชนิด ได้แก่ สารสกัดจากโกจิเบอร์รี่ สารสกัดจากเห็ดหูหนูขาว สารสกัดจากเมล็ดองุ่น สารสกัดจากใบบัวบก สารสกัดจากปักคี้ และสารสกัดจากชะเอมเทศ เพื่อเป็นส่วนหนึ่งของการดูแลสุขภาพในชีวิตประจำวัน",
  },
  {
    question: "ETERNA หนึ่งขวดบรรจุกี่แคปซูล?",
    answer: "บรรจุ 30 แคปซูล",
  },
  {
    question: "ควรรับประทาน ETERNA อย่างไร?",
    answer: "รับประทานวันละ 1 แคปซูล หลังอาหารมื้อใดก็ได้",
  },
  {
    question: "ETERNA หนึ่งขวดรับประทานได้นานเท่าไร?",
    answer: "30 วัน เมื่อรับประทานตามคำแนะนำ",
  },
  {
    question: "ใครบ้างที่ไม่ควรรับประทาน ETERNA?",
    answer:
      "เด็กและสตรีมีครรภ์ไม่ควรรับประทาน ผู้ที่แพ้ถั่วเหลืองควรหลีกเลี่ยง",
  },
  {
    question: "สามารถรับประทานร่วมกับยาหรือผลิตภัณฑ์เสริมอาหารอื่นได้หรือไม่?",
    answer:
      "ควรปรึกษาแพทย์หรือเภสัชกรก่อนรับประทาน โดยเฉพาะผู้ที่มีโรคประจำตัวหรือรับประทานยาเป็นประจำ",
  },
  {
    question: "ETERNA มีเลขสารบบอาหารหรือไม่?",
    answer: "เลขสารบบอาหาร 71-1-02462-5-0509",
  },
  {
    question: "สามารถซื้อ ETERNA ได้ที่ไหน?",
    answer: "สอบถามช่องทางจัดจำหน่ายผ่าน LINE Official Account @Neurolink",
  },
];

export default function EternaFAQ() {
  return (
    <section
      id="faq"
      aria-labelledby="eterna-faq-heading"
      className="bg-white px-5 py-16 sm:px-8 lg:px-14 lg:py-24 xl:px-24"
    >
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <p className="text-caption font-semibold tracking-[0.2em] text-brand">
            FREQUENTLY ASKED QUESTIONS
          </p>

          <h2
            id="eterna-faq-heading"
            className="mt-2 text-h2 font-bold leading-tight text-brand lg:text-h2-desktop"
          >
            คำถามที่พบบ่อย
          </h2>

          <p className="mt-3 text-body text-muted lg:text-lead">
            ทำความรู้จัก ETERNA ให้มากยิ่งขึ้น
          </p>
        </div>

        <div className="mt-10 space-y-3">
          {faqs.map(({ question, answer }) => (
            <details
              key={question}
              name="eterna-faq"
              className="group overflow-hidden rounded-xl border border-outline bg-white open:border-brand-accent open:bg-brand-accent/10"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 text-body font-semibold text-brand transition-colors hover:bg-brand-accent/10 lg:px-6 lg:text-lead [&::-webkit-details-marker]:hidden">
                {question}

                <Plus
                  className="size-6 shrink-0 transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </summary>

              <p className="px-5 pb-5 text-body leading-[1.9] text-ink lg:px-6">
                {answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
