import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";
import Button from "@/components/Button";
import SolutionsAurora from "@/components/SolutionsAurora";

const solutions = [
  {
    category: "AI-POWERED BRAIN MRI ANALYSIS",
    name: "HEURON AgingCare",
    headline: "เข้าใจสุขภาพสมองผ่านเทคโนโลยี AI",
    description:
      "วิเคราะห์ภาพ MRI สมองด้วย AI เพื่อให้ข้อมูลเชิงปริมาณสำหรับประกอบการประเมินและติดตามสุขภาพสมอง",
    image: "/images/heuron-bg.png",
    imageAlt: "ภาพประกอบ AI วิเคราะห์ข้อมูล MRI สมอง",
    href: "/solutions/heuron",
    cta: "Explore HEURON AgingCare",
    color: "green",
    styles: {
      card: "border-[#DCEAE3] shadow-[0_14px_38px_rgba(11,74,55,0.11)] lg:bg-[#F4FAF7] lg:shadow-[0_16px_45px_rgba(11,74,55,0.12),0_3px_12px_rgba(11,74,55,0.05)]",
      overlay:
        "bg-[linear-gradient(90deg,rgba(248,252,250,0.98)_0%,rgba(248,252,250,0.94)_28%,rgba(248,252,250,0.45)_43%,transparent_55%)]",
      accent: "text-[#176349]",
      title: "text-[#0B3328]",
      description: "text-[#40584E]",
    },
  },
  {
    category: "EVERYDAY WELLNESS",
    name: "ETERNA",
    headline: "ใส่ใจสุขภาพในทุกวัน",
    description:
      "ผลิตภัณฑ์เสริมอาหารจากสารสกัดธรรมชาติ \nสำหรับการดูแลตัวเองในทุกวัน",
    image: "/images/eterna-bg.png",
    imageAlt: "ผลิตภัณฑ์เสริมอาหาร ETERNA",
    href: "/solutions/eterna",
    cta: "Discover ETERNA",
    color: "blue",
    styles: {
      card: "border-[#E2E9EF] shadow-[0_14px_38px_rgba(31,71,95,0.09)] lg:bg-[#F5F8FA] lg:shadow-[0_16px_45px_rgba(31,71,95,0.10),0_3px_12px_rgba(31,71,95,0.04)]",
      overlay:
        "bg-[linear-gradient(90deg,rgba(248,250,252,0.98)_0%,rgba(248,250,252,0.94)_28%,rgba(248,250,252,0.45)_43%,transparent_55%)]",
      accent: "text-[#8C6B2B]",
      title: "text-[#173A4A]",
      description: "text-[#405565]",
    },
  },
] as const;

export default function Solutions() {
  return (
    <section
      id="solutions"
      aria-labelledby="solutions-heading"
      className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#EAF4F2_0%,#F4F9F7_18%,#FFFFFF_48%)] px-5 py-12 lg:px-14"
    >
      <SolutionsAurora />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="text-center">
          <p className="text-body font-medium tracking-[0.12em] text-[#506960]">
            OUR SOLUTIONS
          </p>

          <h2
            id="solutions-heading"
            className="mt-3 text-h2 font-bold leading-tight tracking-tight text-[#0B3328] lg:text-h2-desktop"
          >
            เทคโนโลยีและนวัตกรรม
            <br className="lg:hidden" />
            <span className="whitespace-nowrap text-[#16845F]">
              เพื่อสุขภาพ
            </span>
          </h2>

          <p className="mx-auto mt-4 hidden max-w-3xl text-body leading-[1.8] text-[#506960] lg:block">
            NeuroLink นำเทคโนโลยีและนวัตกรรมด้านสุขภาพมาประยุกต์ใช้
            <br />
            เพื่อให้การดูแลสุขภาพเป็นเรื่องที่เข้าใจง่ายและนำไปใช้ได้จริง
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-6 lg:mt-9">
          {solutions.map((solution, index) => (
            <ScrollReveal
              key={solution.name}
              delay={index * 120}
              reverseDelay={index === 0 ? 200 : 0}
            >
              <article
                className={`relative isolate overflow-hidden rounded-3xl border bg-white md:min-h-85 md:border-white/90 ${solution.styles.card}`}
              >
                {/* Tablet / Desktop Background */}
                <div className="pointer-events-none absolute inset-0 -z-20 hidden md:block">
                  <Image
                    src={solution.image}
                    alt=""
                    fill
                    sizes="(min-width: 1280px) 1280px, 100vw"
                    className="object-cover object-center"
                  />
                </div>

                {/* Tablet / Desktop Overlay */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 -z-10 hidden md:block ${solution.styles.overlay}`}
                />

                {/* Mobile Image */}
                <div className="relative h-[205px] overflow-hidden sm:h-[250px] md:hidden">
                  <Image
                    src={solution.image}
                    alt={solution.imageAlt}
                    fill
                    sizes="(min-width: 640px) 600px, 100vw"
                    className="object-cover object-[80%_center]"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-linear-to-b from-transparent via-white/15 to-white"
                  />
                </div>

                {/* Content */}
                <div className="relative flex flex-col items-start px-6 pb-7 pt-6 sm:px-8 md:min-h-85 md:w-[55%] md:justify-center md:px-6 md:py-7 lg:w-[49%] lg:px-10">
                  <p
                    className={`text-caption font-medium leading-normal tracking-wide ${solution.styles.accent}`}
                  >
                    {solution.category}
                  </p>

                  <h3
                    className={`mt-4 text-[27px] font-bold leading-tight tracking-tight sm:text-3xl lg:text-[32px] ${solution.styles.title}`}
                  >
                    {solution.name}
                  </h3>

                  <p
                    className={`mt-3 text-h4 font-semibold leading-normal ${solution.styles.accent}`}
                  >
                    {solution.headline}
                  </p>

                  <p
                    className={`mt-3 max-w-[450px] whitespace-pre-line text-body leading-[1.8] ${solution.styles.description}`}
                  >
                    {solution.description}
                  </p>

                  <div className="mt-6">
                    <Button
                      href={solution.href}
                      color={solution.color}
                      variant="primary"
                      size="md"
                    >
                      {solution.cta}
                    </Button>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
