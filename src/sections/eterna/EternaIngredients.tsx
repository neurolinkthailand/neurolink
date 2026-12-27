"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, RotateCcw, X } from "lucide-react";
import Image from "next/image";
import Button from "@/components/Button";

const imagePath = "/images/eterna/ingredients";

const ingredients = [
  {
    name: "โกจิเบอร์รี่",
    en: "Goji Berry Extract",
    amount: 160,
    image: "goji-berry.png",
    description: [
      "อุดมด้วยสารต้านอนุมูลอิสระ",
      "ดูแลสุขภาพดวงตา",
      "ช่วยเสริมภูมิคุ้มกัน",
    ],
  },
  {
    name: "เห็ดหูหนูขาว",
    en: "White Jelly Mushroom Extract",
    amount: 90,
    image: "white-jelly-mushroom.png",
    description: ["มีพอลิแซ็กคาไรด์", "ช่วยกักเก็บความชุ่มชื้น", "ดูแลผิวพรรณ"],
  },
  {
    name: "เมล็ดองุ่น",
    en: "Grape Extract",
    amount: 60,
    image: "grape-seed.png",
    description: ["มีโอพีซี (OPCs)", "ช่วยดูแลหลอดเลือด", "ช่วยดูแลสุขภาพผิว"],
  },
  {
    name: "ใบบัวบก",
    en: "Pennywort Extract",
    amount: 50,
    image: "pennywort.png",
    description: [
      "มีสารกลุ่มไตรเทอร์พีนอยด์",
      "ดูแลสมอง ระบบประสาท",
      "ดูแลผิวพรรณ",
    ],
  },
  {
    name: "ปักคี้",
    en: "Astragalus Extract",
    amount: 50,
    image: "astragalus.png",
    description: [
      "มีแอสทรากาโลไซด์ (Astragalosides)",
      "ช่วยเสริมภูมิคุ้มกัน",
      "ช่วยให้รู้สึกสดชื่นและมีชีวิตชีวาขึ้น",
    ],
  },
  {
    name: "ชะเอมเทศ",
    en: "Licorice Extract",
    amount: 25,
    image: "licorice.png",
    description: [
      "มีกลีไซร์ริซินและฟลาโวนอยด์",
      "ช่วยดูแลสมดุลร่างกาย",
      "ต้านอนุมูลอิสระ",
    ],
  },
];

const ingredientPositions = [
  "left-[20%] top-[3%] w-24 sm:w-28 lg:left-[17%] lg:top-[2%] lg:w-32 xl:w-40",
  "left-[80%] top-[3%] w-20 sm:w-24 lg:left-[75%] lg:top-[2%] lg:w-24 xl:w-28",
  "left-[90%] top-[36%] w-20 sm:w-24 lg:left-[85%] lg:top-[36%] lg:w-28 xl:w-36",
  "left-[8%] top-[36%] w-20 sm:w-24 lg:left-[10%] lg:top-[40%] lg:w-28 xl:w-32",
  "left-[12%] top-[70%] w-22 sm:w-28 lg:left-[19%] lg:top-[70%] lg:w-32 xl:w-36",
  "left-[90%] top-[70%] w-18 sm:w-22 lg:left-[82%] lg:top-[73%] lg:w-24 xl:w-28",
];

function IngredientCard({
  index,
  onClose,
  modal = false,
}: {
  index: number;
  onClose: () => void;
  modal?: boolean;
}) {
  const ingredient = ingredients[index];

  return (
    <div className="relative overflow-hidden rounded-3xl border border-[#C6A052]/40 bg-linear-to-br from-white via-white/95 to-sky-50/90 p-6 shadow-xl shadow-sky-900/10 backdrop-blur-xl">
      <div className="flex items-center justify-between gap-3">
        <p className="text-caption font-semibold tracking-widest text-[#A17A32]">
          {/* BOTANICAL EXTRACT — 0{index + 1} */}
          สารสกัดคุณภาพจากธรรมชาติ
        </p>

        <button
          type="button"
          aria-label="ปิดข้อมูลสารสกัด"
          onClick={onClose}
          className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted transition-colors hover:bg-sky-100 hover:text-[#0C2340]"
        >
          <X size={20} />
        </button>
      </div>

      <div className="mt-4 flex flex-col items-center gap-4 text-center lg:flex-row lg:text-left">
        <div className="relative aspect-square w-36 shrink-0 lg:w-28 xl:w-36">
          <Image
            src={`${imagePath}/${ingredient.image}`}
            alt=""
            fill
            sizes="144px"
            className="object-contain"
          />
        </div>

        <div className="min-w-0">
          <h3 className="text-h4 font-semibold leading-snug text-[#0C2340] lg:text-h4-desktop">
            สารสกัดจาก{ingredient.name}
          </h3>

          <p className="mt-1 text-caption text-muted">{ingredient.en}</p>

          <div className="mt-3 flex items-baseline justify-center gap-1.5 text-[#A17A32] lg:justify-start">
            <span className="text-h2 font-semibold leading-none tabular-nums lg:text-h2-desktop">
              {ingredient.amount}
            </span>
            <span className="text-body font-medium">มก.</span>
          </div>

          <p className="mt-1 text-caption text-muted">ต่อ 1 แคปซูล</p>
        </div>
      </div>

      <div className="my-5 h-px bg-linear-to-r from-transparent via-[#C6A052]/50 to-transparent" />

      <div className="text-left">
        <p className="text-body font-semibold text-[#0C2340]">
          คุณสมบัติของสารสกัด
        </p>

        <ul className="mt-3 space-y-2">
          {ingredient.description.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 text-body leading-relaxed text-muted lg:text-lead"
            >
              <span
                aria-hidden="true"
                className="mt-2.5 size-1.5 shrink-0 rounded-full bg-[#C6A052]"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {modal && (
        <button
          type="button"
          onClick={onClose}
          className="mt-6 inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1B5186] px-5 py-3 text-body font-semibold text-white transition-colors hover:bg-[#3975A8]"
        >
          <ArrowLeft size={18} aria-hidden="true" />
          กลับไปสำรวจสารสกัด
        </button>
      )}
    </div>
  );
}

export default function EternaIngredients() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIngredient, setActiveIngredient] = useState<number | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !modalOpen) return;

    dialog.showModal();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [modalOpen]);

  function toggleBottle() {
    setIsOpen((previous) => !previous);
    setActiveIngredient(null);
    setModalOpen(false);
  }

  function selectIngredient(index: number) {
    setActiveIngredient(index);
    setModalOpen(true);
  }

  function closeIngredient() {
    setModalOpen(false);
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

          <p className="mt-4 text-body leading-relaxed text-muted lg:text-lead">
            สำรวจสารสกัดธรรมชาติ 6 ชนิด ในทุกแคปซูล
          </p>
        </div>
        {/* Interactive Stage */}
        <div
          id="eterna-ingredient-stage"
          className="relative isolate mx-auto h-112 w-full max-w-xl sm:h-128 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:h-160 lg:max-w-none"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-8 rounded-full bg-sky-100/70 blur-3xl"
          />

          {/* Bottle */}
          <div className="absolute bottom-10 left-1/2 z-20 w-40 -translate-x-1/2 sm:w-52 lg:bottom-4 lg:w-60">
            <div className="relative aspect-[25/48]">
              <Image
                src={`${imagePath}/bottle-gold.png`}
                alt="ผลิตภัณฑ์ ETERNA"
                fill
                sizes="(min-width: 1024px) 240px, (min-width: 640px) 208px, 160px"
                className="object-contain"
              />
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
                    : "pointer-events-none left-1/2 top-1/2 w-24 scale-0 opacity-0"
                }`}
              >
                <button
                  type="button"
                  aria-label={`ดูข้อมูลสารสกัด${ingredient.name}`}
                  aria-pressed={isActive}
                  onClick={() => selectIngredient(index)}
                  className={`relative block aspect-square w-full cursor-pointer rounded-full outline-none transition-transform duration-500 ease-out focus-visible:ring-2 focus-visible:ring-sky-700 focus-visible:ring-offset-4 motion-reduce:transition-none ${
                    isActive
                      ? "scale-110 ring-2 ring-[#C6A052]/70 ring-offset-2 ring-offset-sky-50"
                      : "lg:hover:scale-110"
                  }`}
                >
                  <Image
                    src={`${imagePath}/${ingredient.image}`}
                    alt=""
                    fill
                    sizes="(min-width: 1280px) 160px, (min-width: 1024px) 128px, (min-width: 640px) 112px, 96px"
                    className="object-contain"
                  />
                </button>

                <div className="relative left-1/2 mt-2 w-24 -translate-x-1/2 text-center lg:w-36 xl:w-40">
                  <p className="text-body font-semibold leading-snug text-[#0C2340] lg:text-lead">
                    {ingredient.name}
                  </p>

                  <p className="mt-1 hidden whitespace-nowrap text-caption leading-snug text-muted lg:block">
                    {ingredient.en}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
        {/* Controls & Desktop Details */}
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
              "สำรวจสารสกัด"
            )}
          </Button>

          <p aria-live="polite" className="mt-4 text-caption text-muted">
            {isOpen
              ? "เลือกสารสกัดเพื่อดูข้อมูลเพิ่มเติม"
              : "ค้นพบส่วนประกอบภายใน ETERNA"}
          </p>
        </div>
      </div>

      {/* Mobile Modal */}
      <dialog
        ref={dialogRef}
        aria-label="ข้อมูลสารสกัด ETERNA"
        onCancel={(event) => {
          event.preventDefault();
          closeIngredient();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeIngredient();
          }
        }}
        className="fixed inset-0 m-auto max-h-[calc(100dvh-40px)] w-[calc(100%-40px)] max-w-md overflow-y-auto rounded-3xl bg-transparent p-0 backdrop:bg-[#0C2340]/35 backdrop:backdrop-blur-sm lg:max-w-lg"
      >
        {modalOpen && activeIngredient !== null && (
          <IngredientCard
            index={activeIngredient}
            onClose={closeIngredient}
            modal
          />
        )}
      </dialog>
    </section>
  );
}
