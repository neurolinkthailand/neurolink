import { Suspense } from "react";
import { getAllNews } from "@/lib/insights";
import type { Insight } from "@/types/insight";
import NewsCarousel from "./NewsCarousel";
import NewsSkeleton from "./NewsSkeleton";

async function NewsContent() {
  let articles: Insight[] = [];

  try {
    articles = await getAllNews();
  } catch (error) {
    console.error("Failed to load company news:", error);
  }

  if (articles.length === 0) {
    return (
      <div className="mt-8 rounded-2xl border border-outline bg-page px-6 py-16 text-center">
        <p className="text-h4 font-semibold text-brand">
          ข่าวสารใหม่กำลังจะมาเร็ว ๆ นี้
        </p>
      </div>
    );
  }

  return <NewsCarousel articles={articles} />;
}

export default function News() {
  return (
    <section
      id="news"
      aria-labelledby="news-heading"
      className="bg-white px-5 py-12 lg:px-8 lg:py-16"
    >
      <div className="mx-auto max-w-7xl">
        <p className="text-caption font-semibold tracking-[0.14em] text-[#398366]">
          COMPANY NEWS
        </p>

        <h2
          id="news-heading"
          className="mt-3 text-h2 font-bold leading-tight tracking-tight text-[#0B3328] lg:text-h2-desktop"
        >
          ข่าวสารและ
          <span className="text-[#16825D]">ความเคลื่อนไหว</span>
        </h2>

        <p className="mt-3 text-body leading-relaxed text-[#506960]">
          ติดตามเรื่องราวและความเคลื่อนไหวล่าสุดจาก NeuroLink AI
        </p>

        <Suspense fallback={<NewsSkeleton />}>
          <NewsContent />
        </Suspense>
      </div>
    </section>
  );
}
