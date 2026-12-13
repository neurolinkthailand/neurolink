import { Pill, TriangleAlert, Info, Package } from "lucide-react";

const ingredients = [
  { name: "สารสกัดจากโกจิเบอร์รี่", en: "Goji Berry Extract", amount: 160 },
  {
    name: "สารสกัดจากเห็ดหูหนูขาว",
    en: "White Jelly Mushroom Extract",
    amount: 90,
  },
  { name: "สารสกัดจากเมล็ดองุ่น", en: "Grape Extract", amount: 60 },
  { name: "สารสกัดจากใบบัวบก", en: "Pennywort Extract", amount: 50 },
  { name: "สารสกัดจากปักคี้", en: "Astragalus Extract", amount: 50 },
  { name: "สารสกัดจากชะเอมเทศ", en: "Licorice Extract", amount: 25 },
];

export default function EternaIngredients() {
  return (
    <section
      id="ingredients"
      aria-labelledby="eterna-ingredients-heading"
      className="relative overflow-hidden bg-white px-5 pb-16 pt-8 sm:px-8 lg:px-14 lg:pb-24 lg:pt-12 xl:px-24"
    >
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <div className="text-center lg:text-left">
            <p className="text-caption font-semibold tracking-[0.2em] text-brand">
              KEY INGREDIENTS
            </p>

            <h2 className="mt-2 text-h2 font-bold leading-tight text-brand lg:text-h2-desktop">
              ส่วนประกอบของ ETERNA
            </h2>

            <p className="mt-2 text-body text-muted">
              ส่วนประกอบสำคัญใน 1 แคปซูล
            </p>
          </div>

          <div className="mt-8 overflow-hidden rounded-xl border border-outline">
            <table className="w-full text-left text-body">
              <thead className="bg-brand text-white">
                <tr>
                  <th scope="col" className="px-4 py-4 font-semibold">
                    ส่วนประกอบ
                  </th>
                  <th
                    scope="col"
                    className="whitespace-nowrap px-4 py-4 text-right font-semibold"
                  >
                    ปริมาณ
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-outline">
                {ingredients.map(({ name, en, amount }) => (
                  <tr key={en} className="even:bg-brand-accent/10">
                    <td className="px-4 py-4">
                      <p className="font-medium text-brand">{name}</p>
                      <p className="text-caption text-muted">{en}</p>
                    </td>
                    <td className="whitespace-nowrap px-4 py-4 text-right font-semibold tabular-nums text-brand">
                      {amount} มก.
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="border-t border-outline pt-10 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
          <p className="text-caption font-semibold tracking-[0.2em] text-brand">
            DIRECTIONS & WARNINGS
          </p>

          <h2 className="mt-2 text-h2 font-bold leading-tight text-brand lg:text-h2-desktop">
            วิธีรับประทานและคำเตือน
          </h2>

          <div className="mt-8 divide-y divide-outline">
            <div className="pb-6">
              <h3 className="flex items-center gap-3 text-h4 font-semibold text-brand">
                <Pill className="size-6 shrink-0" aria-hidden="true" />
                วิธีรับประทาน
              </h3>

              <p className="mt-2 text-body text-ink">
                รับประทานวันละ{" "}
                <strong className="text-h4 text-brand">1 แคปซูล</strong>
                <br />
                หลังอาหาร (มื้อใดก็ได้)
              </p>
            </div>

            <div className="py-6">
              <h3 className="flex items-center gap-3 text-h4 font-semibold text-red-700">
                <TriangleAlert className="size-6 shrink-0" aria-hidden="true" />
                คำเตือน
              </h3>

              <p className="mt-2 text-body leading-[1.9] text-ink">
                เด็กและสตรีมีครรภ์ไม่ควรรับประทาน ควรกินอาหารหลากหลายครบ 5 หมู่
                ในสัดส่วนที่เหมาะสมเป็นประจำ
              </p>
            </div>

            <div className="py-6">
              <h3 className="flex items-center gap-3 text-h4 font-semibold text-amber-800">
                <Info className="size-6 shrink-0" aria-hidden="true" />
                ข้อมูลสำหรับผู้แพ้อาหาร
              </h3>

              <p className="mt-2 text-body text-ink">
                มีผลิตภัณฑ์จากถั่วเหลือง
              </p>
            </div>

            <div className="flex items-center gap-3 py-6 text-body text-ink">
              <Package
                className="size-6 shrink-0 text-brand"
                aria-hidden="true"
              />
              มีซองวัตถุกันชื้น
            </div>
          </div>

          <p className="rounded-xl bg-red-50 px-5 py-4 text-center text-body font-semibold text-red-700">
            ไม่มีผลในการป้องกันหรือรักษาโรค
          </p>
        </div>
      </div>
    </section>
  );
}
