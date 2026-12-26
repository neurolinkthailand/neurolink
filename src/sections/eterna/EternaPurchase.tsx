"use client";

import { ShoppingCart, ChevronDown } from "lucide-react";

export default function EternaPurchase() {
  const handlePurchase = () => {
    window.dispatchEvent(new Event("eterna:open-purchase-faq"));
  };

  return (
    <section
      id="purchase"
      aria-labelledby="eterna-purchase-heading"
      className="bg-white px-5 py-8 sm:px-8 lg:px-0 lg:py-10"
    >
      <div className="relative mx-auto flex aspect-3/4 max-w-7xl flex-col justify-end overflow-hidden rounded-3xl border border-[#C6A052]/40 bg-[url('/images/eterna/purchase/purchase-mobile.png')] bg-cover bg-center bg-no-repeat shadow-lg shadow-[#1B5186]/10 lg:aspect-3/1 lg:w-full lg:max-w-none lg:justify-center lg:rounded-none lg:border-0 lg:bg-none lg:shadow-none">
        <div className="px-5 pb-[10%] text-center lg:pb-0">
          <h2
            id="eterna-purchase-heading"
            className="text-h1 font-bold leading-tight text-[#1B5186] lg:sr-only"
          >
            สั่งซื้อ ETERNA
          </h2>

          <p className="mt-3 text-body font-medium leading-relaxed text-[#0C2340] lg:hidden">
            เลือกซื้อออนไลน์หรือค้นหาร้านค้าที่มีจำหน่าย
          </p>

          <button
            type="button"
            onClick={handlePurchase}
            className="mx-auto mt-5 flex w-full max-w-md items-center justify-center gap-3 rounded-full border-2 border-[#C6A052] bg-[#1B5186] px-5 py-3 text-lead font-semibold text-white shadow-lg shadow-[#1B5186]/25 transition-colors hover:bg-[#0C2340] lg:mt-0 lg:py-4 lg:text-h4"
          >
            <ShoppingCart aria-hidden="true" className="size-6 lg:size-7" />
            ดูช่องทางสั่งซื้อ
            <ChevronDown aria-hidden="true" className="size-5 lg:size-6" />
          </button>
        </div>
      </div>
    </section>
  );
}
