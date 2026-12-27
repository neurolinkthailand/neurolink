"use client";

import { ShoppingCart, ChevronDown } from "lucide-react";
import Button from "@/components/Button";

export default function EternaPurchase() {
  const handlePurchase = () => {
    window.dispatchEvent(new Event("eterna:open-purchase-faq"));
  };

  return (
    <section
      id="purchase"
      aria-labelledby="eterna-purchase-heading"
      className="bg-white px-5 py-8 sm:px-8 lg:px-0 lg:py-0"
    >
      <div className="relative mx-auto flex aspect-2/3 max-w-7xl flex-col justify-end overflow-hidden rounded-3xl border border-[#C6A052]/40 bg-[url('/images/eterna/purchase/purchase-mobile.png')] bg-cover bg-top bg-no-repeat shadow-lg shadow-[#1B5186]/10 lg:aspect-3/1 lg:w-full lg:max-w-none lg:justify-center lg:rounded-none lg:border-0 lg:bg-[url('/images/eterna/purchase/purchase-desktop.png')] lg:bg-center lg:shadow-none">
        <div className="px-5 pb-[10%] text-center lg:ml-auto lg:mr-[5%] lg:w-[55%] lg:px-10 lg:pb-0">
          <h2
            id="eterna-purchase-heading"
            className="text-h1 font-bold leading-tight text-[#1B5186] lg:text-h1-desktop xl:text-6xl"
          >
            สั่งซื้อ ETERNA
          </h2>

          <p className="mt-3 text-body font-medium leading-relaxed text-[#0C2340] lg:text-h4-desktop">
            เลือกซื้อออนไลน์หรือค้นหาร้านค้าที่มีจำหน่าย
          </p>

          <Button
            href="#faq"
            variant="primary"
            color="blue"
            size="lg"
            showArrow={false}
            onClick={(event) => {
              event.preventDefault();
              handlePurchase();
            }}
            className="mx-auto mt-5 w-full max-w-md justify-center gap-3 border-2 border-[#C6A052] shadow-xl shadow-[#1B5186]/25 lg:mt-8 lg:py-5 lg:text-h4-desktop"
          >
            <ShoppingCart aria-hidden="true" className="size-6 lg:size-7" />
            ดูช่องทางสั่งซื้อ
            <ChevronDown aria-hidden="true" className="size-5 lg:size-6" />
          </Button>
        </div>
      </div>
    </section>
  );
}
