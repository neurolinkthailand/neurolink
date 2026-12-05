import InsightsHero from "@/sections/insights/InsightsHero";
import FeaturedStory from "@/sections/insights/FeaturedStory";
import InsightsExplorer from "@/components/InsightsExplorer";
import { getAllInsights } from "@/lib/insights";

export default async function InsightsPage() {
  const [featuredArticle, ...remainingArticles] = await getAllInsights();

  return (
    <main className="min-h-screen bg-page">
      <div className="insights-background-content -mt-20 pt-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <InsightsHero />

          {featuredArticle && <FeaturedStory article={featuredArticle} />}
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-5 pb-8 pt-7 sm:px-8 lg:px-10 lg:pb-24 lg:pt-12">
        <div className="mb-7 hidden items-center gap-5 lg:flex">
          <h2 className="shrink-0 text-caption font-bold tracking-[0.16em] text-[#07583F]">
            THE LATEST INSIGHTS
          </h2>

          <div aria-hidden="true" className="h-px flex-1 bg-[#A8C8BB]" />

          <p className="text-caption text-muted">
            บทความล่าสุดและเรื่องราวที่น่าสนใจ
          </p>
        </div>

        <InsightsExplorer articles={remainingArticles} />
      </section>
    </main>
  );
}
