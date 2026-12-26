"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const imagePath = "/images/eterna/icap";

const benefits = [
  {
    image: "preservation.png",
    text: "ช่วยคงคุณค่าของสารสกัด",
  },
  {
    image: "release.png",
    text: "ปลดปล่อยสารสำคัญอย่างเหมาะสม",
  },
  {
    image: "absorption.png",
    text: "ดูดซึมได้ดีในร่างกาย",
  },
];

const standards = [
  {
    image: "ghp.png",
    name: "GHP",
    description: "มาตรฐานสุขลักษณะการผลิตอาหาร",
  },
  {
    image: "haccp.png",
    name: "HACCP",
    description: "ระบบวิเคราะห์อันตรายและควบคุมจุดวิกฤต",
  },
  {
    image: "iso-22000.png",
    name: "ISO 22000",
    description: "ระบบจัดการความปลอดภัยอาหาร",
  },
];

const glassPanelClass =
  "border border-[#B8CEE3] bg-linear-to-br from-white to-[#D5E5F5] shadow-lg shadow-[#1B5186]/10";

const transitionClass =
  "transition-[opacity,translate] duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none";

export default function EternaICap() {
  const sectionRef = useRef<HTMLElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      const frame = requestAnimationFrame(() => setRevealed(true));

      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        setRevealed(true);
        observer.disconnect();
      },
      {
        threshold: 0,
        rootMargin: "0px 0px -20% 0px",
      },
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const revealClass = revealed
    ? "translate-y-0 opacity-100"
    : "translate-y-4 opacity-0";

  return (
    <section
      ref={sectionRef}
      id="icap"
      aria-labelledby="eterna-icap-heading"
      className="relative isolate flex min-h-[calc(100svh-80px)] flex-col justify-center overflow-hidden bg-white bg-[url('/images/eterna/icap/icap-desktop.png')] bg-cover bg-center bg-no-repeat px-5 py-5 sm:px-8 lg:px-14 lg:py-6 xl:px-24"
    >
      {/* Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-white/40"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-12 bg-linear-to-b from-white to-transparent"
      />

      <div className="mx-auto flex w-full max-w-7xl flex-col gap-5">
        {/* Technology Showcase */}
        <div className="grid items-center gap-y-4 lg:grid-cols-[65fr_35fr] lg:gap-x-8 lg:gap-y-0">
          {/* Heading */}
          <div className="text-center lg:col-start-1 lg:row-start-1 lg:text-left">
            <div className="flex items-center justify-center gap-3 lg:justify-start">
              <p className="text-caption font-semibold tracking-[0.2em] text-[#1B5186]">
                PELLET TECHNOLOGY
              </p>

              <span aria-hidden="true" className="h-px w-10 bg-[#C6A052]" />
            </div>

            <h2
              id="eterna-icap-heading"
              className="mt-2 text-h1 font-bold leading-tight tracking-tight text-[#1B5186] lg:text-h1-desktop"
            >
              เทคโนโลยี <span className="italic">iCAP</span>
            </h2>

            <p className="mt-2 text-body font-medium leading-snug text-[#1B5186] lg:text-h4">
              เทคโนโลยีแคปซูลแบบเม็ดเพลเลต
            </p>
          </div>

          {/* Capsule Showcase */}
          <div
            className={`-mx-3 flex min-w-0 items-center justify-center lg:col-start-1 lg:row-start-2 lg:mx-0 ${transitionClass} ${revealClass}`}
          >
            <Image
              src={`${imagePath}/icap-showcase.png`}
              alt="แคปซูล iCAP พร้อมภาพขยายเม็ดเพลเลต"
              width={1728}
              height={864}
              sizes="(min-width: 1024px) 65vw, 100vw"
              className="h-auto max-h-[29svh] w-full object-contain lg:max-h-[48svh]"
            />
          </div>

          {/* Technology Benefits */}
          <ul className="grid gap-3 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:gap-4">
            {benefits.map(({ image, text }, index) => (
              <li
                key={text}
                style={{
                  transitionDelay: `${200 + index * 150}ms`,
                }}
                className={`flex items-center gap-3 rounded-full p-1.5 pr-4 lg:gap-4 lg:p-2 lg:pr-5 ${glassPanelClass} ${transitionClass} ${revealClass}`}
              >
                <Image
                  src={`${imagePath}/${image}`}
                  alt=""
                  width={1248}
                  height={1248}
                  sizes="(min-width: 1280px) 80px, (min-width: 1024px) 64px, 44px"
                  className="size-11 shrink-0 rounded-full object-contain lg:size-16 xl:size-20"
                />

                <span
                  aria-hidden="true"
                  className="h-7 w-px shrink-0 bg-[#C6A052]/70 lg:h-10"
                />

                <p className="text-balance text-body font-medium leading-snug text-[#0C2340] lg:text-lead xl:text-h4">
                  {text}
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* Quality Standards */}
        <div
          className={`rounded-2xl p-3 lg:grid lg:grid-cols-[18fr_82fr] lg:items-center lg:rounded-3xl lg:px-5 lg:py-4 ${glassPanelClass} ${transitionClass} delay-700 ${revealClass}`}
        >
          {/* Standards Heading */}
          <div className="mb-3 text-center lg:mb-0 lg:border-r lg:border-[#C6A052]/50 lg:pr-4 lg:text-left">
            <p className="text-caption font-semibold leading-snug tracking-[0.15em] text-[#1B5186] lg:text-body">
              QUALITY <span className="lg:block">STANDARDS</span>
            </p>

            <h3 className="mt-1 text-body font-semibold leading-snug text-[#0C2340]">
              มาตรฐานการผลิต
            </h3>
          </div>

          {/* Standards Items */}
          <div className="grid grid-cols-3 divide-x divide-[#C6A052]/30">
            {standards.map(({ image, name, description }) => (
              <div
                key={name}
                className="flex min-w-0 flex-col items-center gap-2 px-2 text-center lg:px-4"
              >
                <Image
                  src={`${imagePath}/${image}`}
                  alt={name}
                  width={724}
                  height={724}
                  sizes="(min-width: 1024px) 80px, 64px"
                  className="size-16 object-contain lg:size-20"
                />

                <p className="text-caption leading-snug text-[#0C2340]">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-12 bg-linear-to-t from-white to-transparent"
      />
    </section>
  );
}
