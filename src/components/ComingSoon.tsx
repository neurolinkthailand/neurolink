import Button from "@/components/Button";

type ComingSoonProps = {
  title?: string;
};

export default function ComingSoon({ title = "Coming Soon" }: ComingSoonProps) {
  return (
    <section className="flex min-h-[calc(100dvh-80px)] items-center justify-center bg-linear-to-br from-[#F2FAF7] to-white px-5 py-16 text-center">
      <div className="max-w-xl">
        <p className="text-caption font-semibold tracking-[0.14em] text-[#398366]">
          NEUROLINK AI
        </p>

        <h1 className="mt-4 text-h1 font-bold text-[#0B3328] lg:text-h1-desktop">
          {title}
        </h1>

        <h2 className="mt-4 text-h4 font-semibold text-[#16825D]">
          พบกันเร็ว ๆ นี้
        </h2>

        <p className="mt-4 text-body leading-relaxed text-[#506960]">
          เรากำลังเตรียมเนื้อหาและพัฒนาหน้านี้ เพื่อมอบประสบการณ์ที่ดีให้กับคุณ
        </p>

        <Button
          href="/"
          variant="primary"
          color="green"
          size="lg"
          className="mt-8"
        >
          กลับหน้าหลัก
        </Button>
      </div>
    </section>
  );
}
