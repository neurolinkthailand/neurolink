"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import type { Insight } from "@/types/insight";
import InsightCard from "@/components/InsightCard";

const MOBILE_QUERY = "(max-width: 767px)";
const ALL_ARTICLES = "All Articles";

function subscribe(callback: () => void) {
  const mediaQuery = window.matchMedia(MOBILE_QUERY);

  mediaQuery.addEventListener("change", callback);

  return () => mediaQuery.removeEventListener("change", callback);
}

function getSnapshot() {
  return window.matchMedia(MOBILE_QUERY).matches;
}

function getServerSnapshot() {
  return false;
}

export default function InsightsExplorer({
  articles,
}: {
  articles: Insight[];
}) {
  const [category, setCategory] = useState(ALL_ARTICLES);
  const [page, setPage] = useState(1);

  const isMobile = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  const pageSize = isMobile ? 3 : 6;

  const categories = useMemo(
    () => [
      ALL_ARTICLES,
      ...new Set(articles.map((article) => article.category)),
    ],
    [articles],
  );

  const filteredArticles = useMemo(
    () =>
      category === ALL_ARTICLES
        ? articles
        : articles.filter((article) => article.category === category),
    [articles, category],
  );

  const totalPages = Math.max(1, Math.ceil(filteredArticles.length / pageSize));

  const currentPage = Math.min(page, totalPages);

  const visibleArticles = filteredArticles.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  const pageNumbers = Array.from(
    { length: totalPages },
    (_, index) => index + 1,
  ).filter(
    (number) =>
      number === 1 ||
      number === totalPages ||
      Math.abs(number - currentPage) <= 1,
  );

  function changePage(nextPage: number) {
    setPage(Math.min(Math.max(nextPage, 1), totalPages));
  }

  const paginationClass =
    "flex size-11 shrink-0 items-center justify-center rounded-full text-[#07583F] transition-colors hover:bg-[#EDF5F0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#07583F] disabled:cursor-not-allowed disabled:opacity-30 motion-reduce:transition-none";

  return (
    <div>
      {/* Category Filter */}
      <div
        role="group"
        aria-label="เลือกหมวดหมู่บทความ"
        className="flex items-center gap-2 overflow-x-auto pb-3 scrollbar-hide lg:gap-2.5"
      >
        {categories.map((item) => {
          const active = category === item;

          return (
            <button
              key={item}
              type="button"
              onClick={() => {
                setCategory(item);
                setPage(1);
              }}
              aria-pressed={active}
              className={`inline-flex min-h-11 shrink-0 items-center justify-center whitespace-nowrap rounded-full border px-3 py-2.5 text-caption font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#07583F] motion-reduce:transition-none sm:px-4 ${
                active
                  ? "border-[#07583F] bg-[#07583F] text-white"
                  : "border-[#DCE8E1] bg-white text-[#36594E] hover:border-[#07583F] hover:text-[#07583F]"
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>

      {/* Article Grid */}
      {visibleArticles.length > 0 ? (
        <div className="mt-6 grid auto-rows-[164px] gap-4 sm:auto-rows-[180px] md:auto-rows-[300px] md:grid-cols-2 lg:mt-9 lg:auto-rows-[350px] lg:grid-cols-3 lg:gap-6">
          {visibleArticles.map((article) => (
            <InsightCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-[#E1EAE4] bg-white px-6 py-16 text-center">
          <h3 className="text-h4 font-semibold text-[#103A30]">
            {articles.length === 0
              ? "บทความใหม่กำลังจะมาเร็ว ๆ นี้"
              : "ยังไม่มีบทความในหมวดหมู่นี้"}
          </h3>

          <p className="mt-3 text-body leading-[1.8] text-[#526A61]">
            {articles.length === 0
              ? "ติดตามความรู้ด้านสุขภาพและเทคโนโลยีได้ที่นี่"
              : "ลองเลือกหมวดหมู่อื่นเพื่อสำรวจบทความเพิ่มเติม"}
          </p>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <nav
          aria-label="หน้าบทความ"
          className="mt-8 flex items-center justify-center gap-1 sm:gap-2 lg:mt-14"
        >
          <button
            type="button"
            aria-label="หน้าก่อนหน้า"
            disabled={currentPage === 1}
            onClick={() => changePage(currentPage - 1)}
            className={`${paginationClass} text-h4`}
          >
            ‹
          </button>

          {isMobile ? (
            <span
              aria-live="polite"
              className="min-w-24 text-center text-caption font-medium text-[#36594E]"
            >
              {currentPage} / {totalPages}
            </span>
          ) : (
            pageNumbers.map((number, index) => (
              <span key={number} className="flex items-center gap-1 sm:gap-2">
                {index > 0 && number - pageNumbers[index - 1] > 1 && (
                  <span aria-hidden="true" className="text-[#667A70]">
                    …
                  </span>
                )}

                <button
                  type="button"
                  aria-label={`หน้าที่ ${number}`}
                  aria-current={currentPage === number ? "page" : undefined}
                  onClick={() => changePage(number)}
                  className={`flex size-11 shrink-0 items-center justify-center rounded-full text-caption font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#07583F] motion-reduce:transition-none ${
                    currentPage === number
                      ? "bg-[#07583F] text-white shadow-[0_4px_12px_rgba(7,88,63,0.15)]"
                      : "text-[#36594E] hover:bg-[#EDF5F0]"
                  }`}
                >
                  {number}
                </button>
              </span>
            ))
          )}

          <button
            type="button"
            aria-label="หน้าถัดไป"
            disabled={currentPage === totalPages}
            onClick={() => changePage(currentPage + 1)}
            className={`${paginationClass} text-h4`}
          >
            ›
          </button>
        </nav>
      )}
    </div>
  );
}
