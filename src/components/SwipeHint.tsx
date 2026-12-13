"use client";

import { useEffect, useRef, useState } from "react";
import type { RefObject } from "react";
import dynamic from "next/dynamic";
import type { LottieComponentProps } from "lottie-react";

const Lottie = dynamic<LottieComponentProps>(
  () => import("lottie-react").then((mod) => mod.default),
  { ssr: false },
);

type SwipeHintProps = {
  trackRef: RefObject<HTMLDivElement | null>;
  enabled: boolean;
  label: string;
};

export default function SwipeHint({
  trackRef,
  enabled,
  label,
}: SwipeHintProps) {
  const interacted = useRef(false);
  const hinted = useRef(false);

  const [showHint, setShowHint] = useState(false);
  const [animationData, setAnimationData] = useState<object | null>(null);

  useEffect(() => {
    if (!enabled) return;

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
  }, [enabled]);

  useEffect(() => {
    if (!trackRef.current || !enabled) return;

    const track: HTMLDivElement = trackRef.current;
    const mobile = window.matchMedia("(max-width: 767px)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let visible = false;
    let playing = false;
    let timer: ReturnType<typeof setTimeout>;
    let frame = 0;
    let initial = track.scrollLeft;

    function stopHint() {
      clearTimeout(timer);
      cancelAnimationFrame(frame);

      if (playing) {
        track.scrollLeft = initial;
      }

      playing = false;
      track.style.scrollSnapType = "";
      setShowHint(false);
    }

    function canPlay() {
      return (
        animationData &&
        visible &&
        mobile.matches &&
        !reducedMotion.matches &&
        !hinted.current &&
        !interacted.current &&
        !playing &&
        track.scrollWidth > track.clientWidth
      );
    }

    function scheduleHint() {
      clearTimeout(timer);

      if (!canPlay()) return;

      timer = setTimeout(() => {
        if (!canPlay()) return;

        playing = true;
        initial = track.scrollLeft;

        setShowHint(true);
        track.style.scrollSnapType = "none";

        const start = performance.now();

        function animate(now: number) {
          const progress = Math.min((now - start) / 1500, 1);

          track.scrollLeft = initial + Math.sin(progress * Math.PI) ** 2 * 36;

          if (progress < 1) {
            frame = requestAnimationFrame(animate);
          } else {
            hinted.current = true;
            stopHint();
          }
        }

        frame = requestAnimationFrame(animate);
      }, 2000);
    }

    function handleTrackScroll() {
      if (playing || hinted.current) return;

      if (Math.abs(track.scrollLeft - initial) > 8) {
        interacted.current = true;
        stopHint();
      }
    }

    function handlePointerDown() {
      if (playing) stopHint();
      clearTimeout(timer);
    }

    function handlePointerEnd() {
      scheduleHint();
    }

    function handleMediaChange() {
      if (!mobile.matches || reducedMotion.matches) {
        stopHint();
      } else {
        scheduleHint();
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.intersectionRatio >= 0.15;

        if (visible) {
          scheduleHint();
        } else {
          stopHint();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(track);

    window.addEventListener("scroll", scheduleHint, { passive: true });

    track.addEventListener("scroll", handleTrackScroll, { passive: true });
    track.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("pointerup", handlePointerEnd);
    window.addEventListener("pointercancel", handlePointerEnd);

    mobile.addEventListener("change", handleMediaChange);
    reducedMotion.addEventListener("change", handleMediaChange);

    return () => {
      observer.disconnect();
      stopHint();

      window.removeEventListener("scroll", scheduleHint);
      track.removeEventListener("scroll", handleTrackScroll);
      track.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerEnd);
      window.removeEventListener("pointercancel", handlePointerEnd);

      mobile.removeEventListener("change", handleMediaChange);
      reducedMotion.removeEventListener("change", handleMediaChange);
    };
  }, [trackRef, enabled, animationData]);

  if (!enabled || !animationData) return null;

  return (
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

      <p className="text-body font-medium text-brand">{label}</p>
    </div>
  );
}
