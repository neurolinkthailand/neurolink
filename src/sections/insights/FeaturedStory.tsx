import Image from "next/image";
import Link from "next/link";
import type { getAllInsights } from "@/lib/insights";
import { getInsightImage } from "@/lib/insightImages";

type FeaturedStoryProps = {
  article: Awaited<ReturnType<typeof getAllInsights>>[number];
};

export default function FeaturedStory({ article }: FeaturedStoryProps) {
  const featuredImage = getInsightImage(article);

  return (
    <section className="px-5 pb-8 pt-4 sm:px-8 lg:px-10 lg:pb-12">
      <Link
        href={`/insights/${article.slug}`}
        className="group mx-auto grid max-w-7xl overflow-hidden rounded-[24px] border border-outline bg-white shadow-sm transition-shadow duration-300 hover:shadow-lg motion-reduce:transition-none lg:grid-cols-[0.9fr_1.1fr]"
      >
        {/* Featured Image */}
        <div className="relative aspect-video overflow-hidden bg-brand-ice lg:aspect-auto lg:min-h-[300px]">
          {featuredImage && (
            <Image
              src={featuredImage}
              alt={article.imageAlt || article.title}
              fill
              sizes="(min-width: 1360px) 576px, (min-width: 1024px) 45vw, (min-width: 640px) calc(100vw - 64px), calc(100vw - 40px)"
              className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-105 motion-reduce:transition-none"
            />
          )}
        </div>

        {/* Featured Content */}
        <div className="flex min-w-0 flex-col justify-center p-6 sm:p-8 lg:px-10 lg:py-8 xl:px-12">
          <span className="self-start rounded-full bg-[#E1F6EB] px-3 py-1.5 text-xs font-bold tracking-[0.06em] text-[#116847]">
            FEATURED STORY
          </span>

          <p className="mt-4 text-caption font-semibold text-[#327D64]">
            {article.category}
          </p>

          <h2 className="mt-2 text-h4-desktop font-bold leading-[1.4] text-[#103A30] transition-colors group-hover:text-[#16845F] lg:text-h2">
            {article.title}
          </h2>

          <p className="mt-3 line-clamp-3 text-body leading-[1.85] text-muted">
            {article.excerpt}
          </p>

          <span className="mt-5 inline-flex items-center gap-3 self-start text-body font-semibold text-[#07583F]">
            อ่านบทความเพิ่มเติม
            <span
              aria-hidden="true"
              className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-1"
            >
              →
            </span>
          </span>
        </div>
      </Link>
    </section>
  );
}
