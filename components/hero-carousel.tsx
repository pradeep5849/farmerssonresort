"use client";
import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import slides from "@/lib/home-slides.json";
export default function HeroCarousel({ children }: { children: ReactNode }) {
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState([0]);
  const [primaryLoaded, setPrimaryLoaded] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(true);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (reduced.matches) setPlaying(false);
    };
    sync();
    reduced.addEventListener("change", sync);
    const visibility = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", visibility);
    visibility();
    return () => {
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);
  useEffect(() => {
    if (!primaryLoaded || !playing) return;
    const next = (index + 1) % slides.length;
    const warm = () => setReady((loaded) => loaded.includes(next) ? loaded : [...loaded, next]);
    if (typeof window.requestIdleCallback === "function") {
      const task = window.requestIdleCallback(warm, { timeout: 2000 });
      return () => window.cancelIdleCallback(task);
    }
    const task = window.setTimeout(warm, 1000);
    return () => window.clearTimeout(task);
  }, [index, primaryLoaded, playing]);
  const rotating = playing && !hovered && !focused && visible;
  useEffect(() => {
    if (!rotating) return;
    const timer = window.setInterval(
      () => setIndex((i) => (i + 1) % slides.length),
      7000,
    );
    return () => window.clearInterval(timer);
  }, [rotating]);
  function move(next: number) {
    const target = (next + slides.length) % slides.length;
    setReady((loaded) => loaded.includes(target) ? loaded : [...loaded, target]);
    setPlaying(false);
    setIndex(target);
  }
  return (
    <section
      className="hero hero-carousel"
      aria-labelledby="hero-title"
      aria-roledescription="carousel"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node))
          setFocused(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          move(index + 1);
        }
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          move(index - 1);
        }
      }}
      onTouchStart={(e) => {
        pointer.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }}
      onTouchEnd={(e) => {
        const start = pointer.current;
        pointer.current = null;
        if (!start) return;
        const dx = e.changedTouches[0].clientX - start.x;
        const dy = e.changedTouches[0].clientY - start.y;
        if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.5)
          move(index + (dx < 0 ? 1 : -1));
      }}
    >
      <div className="hero-slides">
        {slides.map((slide, i) => (
          <div
            key={slide.src}
            className={"hero-slide" + (index === i ? " is-active" : "")}
            aria-hidden={index !== i}
            role="group"
            aria-roledescription="slide"
            aria-label={i + 1 + " of " + slides.length + ": " + slide.label}
          >
            {(ready.includes(i) || index === i) && (
              <Image
                src={slide.src}
                alt={slide.alt}
                width={slide.width}
                height={slide.height}
                sizes="100vw"
                priority={i === 0}
                fetchPriority={i === 0 ? "high" : "low"}
                loading={i === 0 ? undefined : "lazy"}
                className="hero-photo"
                onLoad={i === 0 ? () => setPrimaryLoaded(true) : undefined}
              />
            )}
          </div>
        ))}
      </div>
      {children}
      <div className="hero-slider-bar">
        <p
          className="hero-slide-status"
          aria-live={playing ? "off" : "polite"}
          aria-atomic="true"
        >
          {String(index + 1).padStart(2, "0")} /{" "}
          {String(slides.length).padStart(2, "0")}{" "}
          <span>{slides[index].label}</span>
        </p>
        <div
          className="hero-slider-controls"
          role="group"
          aria-label="Slideshow controls"
        >
          <button
            type="button"
            aria-label="Previous photo"
            onClick={() => move(index - 1)}
          >
            <ChevronLeft size={20} />
          </button>
          <div
            className="hero-slide-dots"
            role="group"
            aria-label="Choose a resort photo"
          >
            {slides.map((slide, i) => (
              <button
                key={slide.src}
                type="button"
                aria-label={"Show photo " + (i + 1) + ": " + slide.label}
                aria-pressed={i === index}
                onClick={() => move(i)}
              >
                <span />
              </button>
            ))}
          </div>
          <button
            type="button"
            aria-label="Next photo"
            onClick={() => move(index + 1)}
          >
            <ChevronRight size={20} />
          </button>
          <button
            type="button"
            aria-label={playing ? "Pause slideshow" : "Play slideshow"}
            onClick={() => {
              if (playing) setPlaying(false);
              else {
                setHovered(false);
                setFocused(false);
                setPlaying(true);
              }
            }}
          >
            {playing ? <Pause size={18} /> : <Play size={18} />}
          </button>
        </div>
      </div>
    </section>
  );
}
