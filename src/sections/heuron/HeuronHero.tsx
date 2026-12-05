import Button from "@/components/Button";

export default function HeuronHero() {
  return (
    <section
      aria-labelledby="heuron-heading"
      className="heuron-hero relative isolate -mt-20 min-h-svh overflow-hidden bg-[#073B40] bg-[url('/images/heuron/hero-mobile.png')] bg-cover bg-center bg-no-repeat pt-20 lg:bg-[url('/images/heuron/hero-desktop.png')] lg:bg-[80%_center] xl:bg-[length:100%_auto] xl:bg-top"
    >
      <div
        aria-hidden="true"
        className="solutions-motion pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="solutions-glow" />

        <div className="solutions-particles">
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-16 bg-linear-to-t from-[#073B40] to-transparent lg:h-24"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 pb-72 pt-8 text-center sm:px-8 md:pb-96 md:pt-12 lg:flex lg:min-h-[calc(100svh-80px)] lg:items-center lg:px-14 lg:py-10 lg:text-left xl:px-24">
        <div className="solutions-hero-content mx-auto max-w-[580px] lg:mx-0 lg:max-w-[360px] xl:max-w-[580px] xl:-translate-y-6">
          <p className="text-caption font-semibold tracking-[0.18em] text-[#7DE9D5]">
            HEURON AGINGCARE
          </p>

          <h1
            id="heuron-heading"
            className="mt-4 text-h1 font-bold leading-[1.15] tracking-tight text-white lg:mt-5 lg:text-[42px] lg:leading-[1.2] xl:text-[56px]"
          >
            Understand Your
            <br />
            Brain Beyond
            <br />
            <span className="text-[#5EEAD4]">the Image</span>
          </h1>

          <div
            aria-hidden="true"
            className="mx-auto mt-4 h-1 w-12 rounded-full bg-linear-to-r from-[#5EEAD4] to-transparent lg:mx-0 lg:mt-6 lg:w-16"
          />

          <p className="mx-auto mt-4 max-w-[540px] text-body leading-[1.75] text-white/85 lg:mx-0 lg:mt-5 lg:leading-[1.9] xl:text-lead">
            HEURON AgingCare ใช้เทคโนโลยี AI ช่วยวิเคราะห์ข้อมูลจากภาพ MRI สมอง
            เพื่อเปลี่ยนข้อมูลจากภาพทางการแพทย์ให้เป็นข้อมูลเชิงปริมาณ
            ที่ช่วยให้เห็นข้อมูลเกี่ยวกับโครงสร้างของสมองได้ชัดเจนยิ่งขึ้น
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 lg:mt-6 lg:justify-start lg:gap-3">
            <Button
              href="/#contact"
              variant="secondary"
              className="bg-linear-to-r from-[#FFF1CE] via-[#E4C58A] to-[#C9A365] px-4 text-xs text-[#173E37]! shadow-[0_4px_24px_#D4AF3740] hover:brightness-110 lg:px-6 lg:text-sm"
            >
              สอบถามบริการ
            </Button>

            <span className="inline-flex items-center justify-center rounded-full border border-white/50 bg-[#073B40]/80 px-4 py-3 text-xs font-semibold text-white/90 backdrop-blur-md lg:px-6 lg:text-sm">
              ค้นหาสถานที่ให้บริการ
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
