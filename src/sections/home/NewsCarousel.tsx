"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import type { LottieComponentProps } from "lottie-react";
import type { Insight } from "@/types/insight";
import Button from "@/components/Button";

const Lottie = dynamic<LottieComponentProps>(
  () => import("lottie-react").then((mod) => mod.default),
  { ssr: false },
);

type NewsCarouselProps = {
  articles: Insight[];
  isMock: boolean;
};

export default function NewsCarousel({ articles, isMock }: NewsCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const interacted = useRef(false);
  const hinted = useRef(false);

  const [active, setActive] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [animationData, setAnimationData] = useState<object | null>(null);

  const hasMultiple = articles.length > 1;

  function goTo(index: number) {
    const track = trackRef.current;

    if (!track || index < 0 || index >= articles.length) return;

    interacted.current = true;

    track.scrollTo({
      left: index * track.clientWidth,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }

  useEffect(() => {
    if (!hasMultiple) return;

    const mobile = window.matchMedia("(max-width: 767px)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!mobile.matches || reducedMotion.matches) return;

    const controller = new AbortController();

    fetch("/animations/swipe-left.json", {
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) throw new Error("Animation not found");
        return response.json();
      })
      .then(setAnimationData)
      .catch((error) => {
        if (error.name !== "AbortError") {
          console.error("Failed to load swipe animation:", error);
        }
      });

    return () => controller.abort();
  }, [hasMultiple]);

  useEffect(() => {
    if (!trackRef.current || !hasMultiple || !animationData) return;

    const track: HTMLDivElement = trackRef.current;

    const mobile = window.matchMedia("(max-width: 767px)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let visible = false;
    let timer: ReturnType<typeof setTimeout>;
    let frame = 0;
    let initial: number | null = null;

    function stopHint(restore = true) {
      clearTimeout(timer);
      cancelAnimationFrame(frame);

      if (restore && initial !== null) {
        track.scrollLeft = initial;
      }

      initial = null;
      track.style.scrollSnapType = "";
      setShowHint(false);
    }

    function cancelHint() {
      interacted.current = true;
      stopHint(false);
    }

    function scheduleHint() {
      clearTimeout(timer);

      if (
        !visible ||
        !mobile.matches ||
        reducedMotion.matches ||
        hinted.current ||
        interacted.current
      ) {
        return;
      }

      timer = setTimeout(() => {
        if (
          !visible ||
          !mobile.matches ||
          reducedMotion.matches ||
          interacted.current
        ) {
          return;
        }

        hinted.current = true;
        setShowHint(true);

        track.style.scrollSnapType = "none";

        const start = performance.now();
        const offset = track.scrollLeft;
        const duration = 1500;

        initial = offset;

        function animate(now: number) {
          const progress = Math.min((now - start) / duration, 1);

          track.scrollLeft = offset + Math.sin(progress * Math.PI) ** 2 * 36;

          if (progress < 1) {
            frame = requestAnimationFrame(animate);
          } else {
            stopHint();
          }
        }

        frame = requestAnimationFrame(animate);
      }, 2000);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;

        if (visible) {
          scheduleHint();
        } else {
          stopHint();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(track);

    window.addEventListener("scroll", scheduleHint, {
      passive: true,
    });

    track.addEventListener("pointerdown", cancelHint);
    track.addEventListener("wheel", cancelHint, {
      passive: true,
    });
    track.addEventListener("keydown", cancelHint);

    return () => {
      observer.disconnect();
      stopHint();

      window.removeEventListener("scroll", scheduleHint);
      track.removeEventListener("pointerdown", cancelHint);
      track.removeEventListener("wheel", cancelHint);
      track.removeEventListener("keydown", cancelHint);
    };
  }, [hasMultiple, animationData]);

  return (
    <div className="mt-6 lg:mt-9">
      {hasMultiple && (
        <div className="mb-5 hidden items-center justify-end gap-3 md:flex">
          <span className="mr-2 text-caption tabular-nums text-muted">
            {String(active + 1).padStart(2, "0")} /{" "}
            {String(articles.length).padStart(2, "0")}
          </span>

          {[-1, 1].map((direction) => (
            <button
              key={direction}
              type="button"
              aria-label={direction === -1 ? "ข่าวก่อนหน้า" : "ข่าวถัดไป"}
              disabled={
                direction === -1 ? active === 0 : active === articles.length - 1
              }
              onClick={() => goTo(active + direction)}
              className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-brand text-brand transition-colors hover:bg-brand hover:text-white disabled:cursor-default disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-brand"
            >
              {direction === -1 ? "←" : "→"}
            </button>
          ))}
        </div>
      )}

      <div className="relative overflow-hidden rounded-2xl">
        <div
          ref={trackRef}
          role="region"
          aria-label="ข่าวสารบริษัท"
          tabIndex={0}
          onScroll={(event) => {
            const track = event.currentTarget;

            const index = Math.round(track.scrollLeft / track.clientWidth);

            setActive(Math.max(0, Math.min(index, articles.length - 1)));
          }}
          className="relative flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {articles.map((article) => (
            <article
              key={article.id}
              className="w-full shrink-0 snap-start overflow-hidden rounded-2xl border border-outline bg-white md:grid md:grid-cols-[1.15fr_1fr]"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#F2F8F4] md:aspect-auto md:min-h-[360px]">
                {article.coverImage ? (
                  <img
                    src={article.coverImage}
                    alt={article.imageAlt}
                    loading="lazy"
                    className="absolute inset-0 size-full object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center bg-linear-to-br from-white via-[#EAF4EE] to-[#DDEFE5]">
                    <span className="text-h4-desktop font-semibold tracking-widest text-brand">
                      NEUROLINK AI
                    </span>
                  </div>
                )}
              </div>

              <div className="flex flex-col justify-center p-6 md:p-8 lg:p-12">
                <p className="text-caption font-semibold tracking-[0.14em] text-[#398366]">
                  {isMock ? "PREVIEW · COMPANY NEWS" : "COMPANY NEWS"}
                </p>

                {article.publishedAt && (
                  <time
                    dateTime={article.publishedAt}
                    className="mt-2 text-caption text-muted"
                  >
                    {new Intl.DateTimeFormat("th-TH", {
                      dateStyle: "long",
                      timeZone: "Asia/Bangkok",
                    }).format(new Date(article.publishedAt))}
                  </time>
                )}

                <h3 className="mt-4 text-h4 font-bold leading-[1.4] text-brand lg:text-h2">
                  {article.title}
                </h3>

                <div
                  aria-hidden="true"
                  className="mt-4 h-0.5 w-12 bg-brand-accent"
                />

                <p className="mt-4 text-body leading-[1.8] text-muted">
                  {article.excerpt}
                </p>

                {!isMock && (
                  <Button
                    href={`/insights/${article.slug}`}
                    variant="outline"
                    className="mt-6"
                  >
                    อ่านข่าวเพิ่มเติม
                  </Button>
                )}
              </div>
            </article>
          ))}
        </div>

        {hasMultiple && animationData && (
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center rounded-2xl bg-white/80 backdrop-blur-[3px] transition-opacity duration-300 motion-reduce:transition-none md:hidden ${
              showHint ? "opacity-100" : "opacity-0"
            }`}
          >
            <div className="size-28">
              <Lottie
                key={String(showHint)}
                animationData={animationData}
                autoplay={showHint}
                loop={false}
                className="size-full"
              />
            </div>

            <p className="text-body font-medium text-brand">
              เลื่อนดูข่าวถัดไป
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
