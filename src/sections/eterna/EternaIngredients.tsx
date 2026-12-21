"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";
import Image from "next/image";
import Button from "@/components/Button";

const imagePath = "/images/eterna/ingredients";

const ingredients = [
  {
    name: "โกจิเบอร์รี่",
    en: "Goji Berry Extract",
    amount: 160,
    image: "goji-berry.png",
  },
  {
    name: "เห็ดหูหนูขาว",
    en: "White Jelly Mushroom Extract",
    amount: 90,
    image: "white-jelly-mushroom.png",
  },
  {
    name: "เมล็ดองุ่น",
    en: "Grape Seed Extract",
    amount: 60,
    image: "grape-seed.png",
  },
  {
    name: "ใบบัวบก",
    en: "Pennywort Extract",
    amount: 50,
    image: "pennywort.png",
  },
  {
    name: "ปักคี้",
    en: "Astragalus Extract",
    amount: 50,
    image: "astragalus.png",
  },
  {
    name: "ชะเอมเทศ",
    en: "Licorice Extract",
    amount: 25,
    image: "licorice.png",
  },
];

const ingredientPositions = [
  "left-[23%] top-[3%] w-24 sm:w-28 lg:left-[17%] lg:top-[2%] lg:w-32 xl:w-40", //โกจิเบอร์รี่
  "left-[70%] top-0 w-20 sm:w-24 lg:left-[53%] lg:top-0 lg:w-24 xl:w-28", //เห็ด
  "left-[84%] top-[47%] w-20 sm:w-24 lg:left-[85%] lg:top-[36%] lg:w-28 xl:w-36", //องุ่น
  "left-[15%] top-[36%] w-20 sm:w-24 lg:left-[10%] lg:top-[40%] lg:w-28 xl:w-32", //ใบบัวบก
  "left-[18%] top-[70%] w-22 sm:w-28 lg:left-[19%] lg:top-[70%] lg:w-32 xl:w-36", //ปักคี้
  "left-[84%] top-[76%] w-18 sm:w-22 lg:left-[82%] lg:top-[73%] lg:w-24 xl:w-28", //ชะเอม
];

export default function EternaIngredients() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIngredient, setActiveIngredient] = useState<number | null>(null);

  function toggleBottle() {
    setIsOpen((previous) => !previous);
    setActiveIngredient(null);
  }

  return (
    <section
      id="ingredients"
      aria-labelledby="eterna-ingredients-heading"
      className="relative isolate overflow-hidden bg-linear-to-b from-white via-sky-50 to-white px-5 py-12 sm:px-8 lg:px-14 lg:py-16"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-y-6 lg:grid-cols-[2fr_3fr] lg:grid-rows-2 lg:gap-x-8 lg:gap-y-6">
        {/* Heading */}
        <div className="text-center lg:col-start-1 lg:row-start-1 lg:self-end lg:text-left">
          <p className="text-caption font-semibold tracking-widest text-[#1B5186]">
            KEY INGREDIENTS
          </p>

          <h2
            id="eterna-ingredients-heading"
            className="mt-3 text-h2 font-bold leading-tight text-[#0C2340] lg:text-h2-desktop"
          >
            ส่วนประกอบของ ETERNA
          </h2>

          <p className="mt-4 text-body leading-relaxed text-muted">
            สำรวจสารสกัดธรรมชาติ 6 ชนิด ในทุกแคปซูล
          </p>
        </div>

        {/* Interactive Stage */}
        <div
          id="eterna-ingredient-stage"
          className="relative isolate mx-auto h-112 w-full max-w-xl sm:h-128 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:h-160 lg:max-w-none"
        >
          {/* Ambient Light */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-8 rounded-full bg-sky-100/70 blur-3xl"
          />

          {/* Bottle */}
          <div className="absolute bottom-4 left-1/2 z-20 w-48 -translate-x-1/2 sm:w-64 lg:w-88">
            <div className="relative aspect-3/4">
              <Image
                src={`${imagePath}/bottle.png`}
                alt="ขวดผลิตภัณฑ์ ETERNA"
                fill
                sizes="(min-width: 1024px) 352px, (min-width: 640px) 256px, 192px"
                className="object-contain"
              />

              {/* Bottle Cap */}
              <div
                className={`pointer-events-none absolute top-[2%] z-30 aspect-2/1 w-[76%] -translate-x-1/2 transition-[left,translate,rotate] duration-1000 ease-in-out motion-reduce:transition-none ${
                  isOpen
                    ? "left-[105%] -translate-y-12 rotate-25 lg:left-[120%] lg:-translate-y-28"
                    : "left-1/2 translate-y-0 rotate-0"
                }`}
              >
                <Image
                  src={`${imagePath}/bottle-cap.png`}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 268px, 195px"
                  className="object-contain"
                />
              </div>
            </div>
          </div>

          {/* Ingredients */}
          {ingredients.map((ingredient, index) => {
            const isActive = activeIngredient === index;

            return (
              <div
                key={ingredient.en}
                inert={!isOpen}
                className={`absolute z-30 -translate-x-1/2 transition-[top,left,opacity,scale] duration-1000 ease-out motion-reduce:transition-none ${
                  isOpen
                    ? `${ingredientPositions[index]} scale-100 opacity-100 delay-300`
                    : "pointer-events-none left-1/2 top-[48%] w-24 scale-0 opacity-0"
                }`}
              >
                <button
                  type="button"
                  aria-label={`${ingredient.name} ${ingredient.amount} มิลลิกรัม`}
                  aria-pressed={isActive}
                  onClick={() =>
                    setActiveIngredient((previous) =>
                      previous === index ? null : index,
                    )
                  }
                  className={`group relative isolate block aspect-square w-full cursor-pointer rounded-full outline-none transition-transform duration-500 ease-out focus-visible:ring-2 focus-visible:ring-sky-700 focus-visible:ring-offset-4 motion-reduce:transition-none ${
                    isActive ? "scale-110" : "lg:hover:scale-110"
                  }`}
                >
                  {/* Original Ingredient */}
                  <Image
                    src={`${imagePath}/${ingredient.image}`}
                    alt=""
                    fill
                    sizes="(min-width: 1280px) 160px, (min-width: 1024px) 128px, (min-width: 640px) 112px, 96px"
                    className={`object-contain transition-[opacity,scale] duration-500 ease-out motion-reduce:transition-none ${
                      isActive
                        ? "scale-90 opacity-0"
                        : "scale-100 opacity-100 lg:group-hover:scale-90 lg:group-hover:opacity-0"
                    }`}
                  />

                  {/* Crystal Glass */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-[6%] rounded-full transition-[opacity,scale] duration-500 ease-out motion-reduce:transition-none ${
                      isActive
                        ? "scale-100 opacity-100"
                        : "scale-90 opacity-0 lg:group-hover:scale-100 lg:group-hover:opacity-100"
                    }`}
                  >
                    {/* Glass Surface */}
                    <div
                      className="absolute inset-0 rounded-full border border-sky-200/80 bg-white/10 backdrop-blur-sm"
                      style={{
                        background:
                          "radial-gradient(circle at 35% 25%, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0.02) 50%, rgba(147,197,253,0.15) 75%, rgba(125,177,219,0.45) 92%, rgba(255,255,255,0.9) 100%)",
                        boxShadow:
                          "inset 2px 3px 6px rgba(255,255,255,0.95), inset -3px -4px 8px rgba(100,160,210,0.3), 0 8px 24px rgba(125,177,219,0.2)",
                      }}
                    />

                    {/* Crystal Rim */}
                    <div
                      className="absolute inset-1 rounded-full border border-white/80"
                      style={{
                        boxShadow:
                          "inset 0 0 5px rgba(255,255,255,0.8), 0 0 4px rgba(198,160,82,0.2)",
                      }}
                    />

                    {/* Upper Reflection */}
                    <span className="absolute left-[15%] top-[10%] h-[12%] w-[40%] -rotate-35 rounded-full bg-white/90 blur-[2px]" />

                    {/* Lower Reflection */}
                    <span className="absolute bottom-[10%] right-[15%] h-[7%] w-[28%] -rotate-35 rounded-full bg-white/80 blur-[1px]" />

                    {/* Ingredient Amount */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-[#0C2340]">
                      <span className="text-2xl font-bold leading-none tracking-tight tabular-nums lg:text-3xl xl:text-4xl">
                        {ingredient.amount}
                      </span>

                      <span className="mt-1 text-caption font-semibold text-[#1B5186] lg:text-body">
                        มก.
                      </span>
                    </div>
                  </div>
                </button>

                {/* Ingredient Name */}
                <div className="relative left-1/2 mt-2 w-24 -translate-x-1/2 text-center lg:w-36 xl:w-40">
                  <p className="text-caption font-semibold leading-snug text-[#0C2340] lg:text-body">
                    {ingredient.name}
                  </p>

                  <p className="mt-1 hidden text-caption leading-snug text-muted lg:block">
                    {ingredient.en}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Controls */}
        <div className="relative z-30 text-center lg:col-start-1 lg:row-start-2 lg:self-start lg:text-left">
          <Button
            href="#ingredients"
            color="blue"
            onClick={(event) => {
              event.preventDefault();
              toggleBottle();
            }}
            showArrow={!isOpen}
          >
            {isOpen ? (
              <span className="inline-flex items-center gap-2">
                <RotateCcw size={18} aria-hidden="true" />
                เริ่มใหม่
              </span>
            ) : (
              "เปิดขวดเพื่อสำรวจ"
            )}
          </Button>

          <p aria-live="polite" className="mt-4 text-caption text-muted">
            {isOpen
              ? "เลือกสมุนไพรเพื่อดูปริมาณใน 1 แคปซูล"
              : "ค้นพบส่วนประกอบภายใน ETERNA"}
          </p>
        </div>
      </div>
    </section>
  );
}
