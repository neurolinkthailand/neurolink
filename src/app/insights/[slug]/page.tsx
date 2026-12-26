import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { cache } from "react";
import sanitizeHtml from "sanitize-html";
import Button from "@/components/Button";
import { getInsightBySlug } from "@/lib/insights";

type PageProps = {
  params: Promise<{ slug: string }>;
};

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

const getArticle = cache(getInsightBySlug);

const dateFormatter = new Intl.DateTimeFormat("th-TH", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Asia/Bangkok",
});

function formatPublishedDate(date?: string | null) {
  if (!date) return null;

  const parsed = new Date(date);

  return Number.isNaN(parsed.getTime()) ? null : dateFormatter.format(parsed);
}

function getPlainText(html: string) {
  return sanitizeHtml(html, {
    allowedTags: [],
    allowedAttributes: {},
  })
    .replace(/\s+/g, " ")
    .trim();
}

function prepareArticleContent(content: string) {
  let headingIndex = 0;

  const hasHtml = /<\/?[a-z][^>]*>/i.test(content);

  const source = hasHtml
    ? content
    : content
        .trim()
        .split(/\r?\n\s*\r?\n/)
        .map((paragraph) => {
          const escaped = paragraph
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;");

          return `<p>${escaped.replace(/\r?\n/g, "<br>")}</p>`;
        })
        .join("");

  const html = sanitizeHtml(source, {
    allowedTags: [
      "p",
      "br",
      "strong",
      "b",
      "em",
      "i",
      "h2",
      "h3",
      "h4",
      "ul",
      "ol",
      "li",
      "a",
      "blockquote",
      "img",
      "figure",
      "figcaption",
    ],
    allowedAttributes: {
      h2: ["id"],
      a: ["href", "title", "target", "rel"],
      img: ["src", "alt", "width", "height"],
    },
    allowedSchemes: ["http", "https", "mailto"],
    transformTags: {
      h2: () => ({
        tagName: "h2",
        attribs: {
          id: `article-section-${++headingIndex}`,
        },
      }),
      a: (tagName, attribs) => ({
        tagName,
        attribs:
          attribs.target === "_blank"
            ? {
                ...attribs,
                rel: "noopener noreferrer",
              }
            : attribs,
      }),
    },
  });

  const headings = Array.from(
    html.matchAll(
      /<h2\b[^>]*\bid="(article-section-\d+)"[^>]*>([\s\S]*?)<\/h2>/gi,
    ),
    ([, id, text]) => ({
      id,
      title: getPlainText(text),
    }),
  ).filter((heading) => heading.title);

  return { html, headings };
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);

  if (!article) {
    return {
      title: "ไม่พบบทความ | NeuroLink AI",
      robots: { index: false, follow: false },
    };
  }

  const title = article.seo?.metaTitle || article.title;
  const description =
    article.seo?.metaDescription ||
    article.excerpt ||
    getPlainText(article.content || "").slice(0, 160);

  const image = article.coverImage;
  const path = `/insights/${encodeURIComponent(slug)}`;

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      type: "article",
      url: path,
      ...(image && { images: [{ url: image }] }),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(image && { images: [image] }),
    },
  };
}

export default async function InsightDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const article = await getArticle(slug);

  if (!article) notFound();

  const publishedDate = formatPublishedDate(article.publishedAt);
  const { html, headings } = prepareArticleContent(article.content || "");

  const hasToc = headings.length > 1;

  return (
    <main className="min-h-screen bg-white">
      {/* Article Header */}
      <header className="mx-auto max-w-[1180px] px-5 pt-7 pb-10 sm:px-8 lg:pt-10 lg:pb-12">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-caption font-medium text-[#398366]">
          {article.category && <span>{article.category}</span>}

          {article.category && publishedDate && (
            <span aria-hidden="true" className="text-[#A4B9AE]">
              •
            </span>
          )}

          {publishedDate && (
            <time dateTime={article.publishedAt ?? undefined}>
              {publishedDate}
            </time>
          )}
        </div>

        <h1 className="mt-4 text-h2 font-bold leading-[1.35] tracking-tight text-[#0B3328] sm:text-h2-desktop lg:mt-5 lg:text-h1-desktop lg:leading-[1.25]">
          {article.title}
        </h1>

        {article.excerpt && (
          <p className="mt-5 max-w-[820px] text-body leading-[1.85] text-[#526A61] sm:text-lead lg:mt-6">
            {article.excerpt}
          </p>
        )}

        <figure className="relative mt-8 flex aspect-[16/10] items-center justify-center overflow-hidden rounded-[18px] bg-[#EAF3EE] sm:mt-10 sm:aspect-[16/8] sm:rounded-[22px] lg:mt-11 lg:aspect-[21/9]">
          {article.coverImage ? (
            <Image
              src={article.coverImage}
              alt={article.imageAlt || article.title}
              fill
              priority
              sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1179px) calc(100vw - 64px), 1116px"
              className="object-cover"
            />
          ) : (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-14 text-[#8BB5A1]"
              role="img"
              aria-label="ยังไม่มีภาพประกอบบทความ"
            >
              <rect x="3" y="3" width="18" height="18" rx="3" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <path d="m21 15-5-5L5 21" />
            </svg>
          )}
        </figure>
      </header>

      {/* Article Content */}
      <section id="article-content" className="px-5 pb-20 sm:px-8 lg:pb-24">
        <div className="mx-auto max-w-[1180px] border-t border-[#E3ECE6] pt-9 lg:pt-12">
          <div
            className={
              hasToc
                ? "grid gap-10 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-14"
                : ""
            }
          >
            {hasToc && (
              <aside className="hidden lg:block">
                <nav
                  aria-label="สารบัญบทความ"
                  className="sticky top-28 max-h-[calc(100dvh-140px)] overflow-y-auto rounded-2xl border border-[#E3ECE6] bg-[#F8FBF9] p-5"
                >
                  <p className="mb-5 text-xs font-bold tracking-[0.12em] text-[#087D56]">
                    IN THIS ARTICLE
                  </p>

                  <ul className="space-y-1">
                    {headings.map((heading) => (
                      <li key={heading.id}>
                        <a
                          href={`#${heading.id}`}
                          className="block rounded-lg px-3 py-3 text-caption leading-[1.65] text-[#526A61] transition-colors hover:bg-[#E5F3EB] hover:text-[#087D56] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087D56] motion-reduce:transition-none"
                        >
                          {heading.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </aside>
            )}

            <article className="min-w-0 max-w-[820px]">
              <div
                className="article-content"
                dangerouslySetInnerHTML={{ __html: html }}
              />

              <div className="mt-12 border-t border-[#E3ECE6] pt-7">
                <Button
                  href="/insights"
                  variant="outline"
                  color="green"
                  size="md"
                  showArrow={false}
                >
                  ← ดูบทความทั้งหมด
                </Button>
              </div>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
