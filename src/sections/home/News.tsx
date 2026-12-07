import { getAllNews } from "@/lib/insights";
import type { Insight } from "@/types/insight";
import NewsCarousel from "./NewsCarousel";

const mockNews: Insight[] = [
  {
    id: "mock-1",
    slug: "mock-1",
    title: "Connecting Technology with Better Health",
    excerpt: "ร่วมติดตามความเคลื่อนไหวและนวัตกรรมด้านสุขภาพจาก NeuroLink AI",
    coverImage: "",
    imageAlt: "NeuroLink AI",
    category: "Company News",
    publishedAt: "",
  },
  {
    id: "mock-2",
    slug: "mock-2",
    title: "Moving Forward with Healthcare Innovation",
    excerpt: "อีกก้าวของการเชื่อมโยงเทคโนโลยีเข้ากับการดูแลสุขภาพ",
    coverImage: "",
    imageAlt: "Healthcare Innovation",
    category: "Company News",
    publishedAt: "",
  },
  {
    id: "mock-3",
    slug: "mock-3",
    title: "Science for Better Living",
    excerpt: "ติดตามเรื่องราวและแนวคิดเพื่อคุณภาพชีวิตที่ดียิ่งขึ้น",
    coverImage: "",
    imageAlt: "Science for Better Living",
    category: "Company News",
    publishedAt: "",
  },
];

export default async function News() {
  let articles: Insight[] = [];

  try {
    articles = await getAllNews();
  } catch (error) {
    console.error("Failed to load company news:", error);
  }

  const isMock =
    articles.length === 0 && process.env.NODE_ENV === "development";

  if (isMock) articles = mockNews;

  return (
    <section
      id="news"
      aria-labelledby="news-heading"
      className="bg-white px-5 py-12 lg:px-8 lg:py-16"
    >
      <div className="mx-auto max-w-[1280px]">
        <p className="text-caption font-semibold tracking-[0.14em] text-[#398366]">
          COMPANY NEWS
        </p>

        <h2
          id="news-heading"
          className="mt-3 text-h2 font-bold leading-[1.25] tracking-tight text-[#0B3328] lg:text-h2-desktop"
        >
          ข่าวสารและ
          <span className="text-[#16825D]">ความเคลื่อนไหว</span>
        </h2>

        <p className="mt-3 text-body leading-[1.8] text-[#506960]">
          ติดตามเรื่องราวและความเคลื่อนไหวล่าสุดจาก NeuroLink AI
        </p>

        {articles.length > 0 ? (
          <NewsCarousel articles={articles} isMock={isMock} />
        ) : (
          <div className="mt-8 rounded-2xl border border-outline bg-page px-6 py-16 text-center">
            <p className="text-h4 font-semibold text-brand">
              ข่าวสารใหม่กำลังจะมาเร็ว ๆ นี้
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
