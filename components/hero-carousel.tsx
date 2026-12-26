"use client";
import { preload } from "react-dom";
import Image, { getImageProps } from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import slides from "@/lib/home-slides.json";
const mobileHeroMedia = "(max-width: 600px)";
const mobilePoolSrcSet = [480, 720, 768, 828, 960]
  .map((width) => `/hero-media/pool-v1-${width}/ ${width}w`)
  .join(", ");
const { props: poolImage } = getImageProps({
  src: slides[0].src,
  alt: slides[0].alt,
  width: slides[0].width,
  height: slides[0].height,
  sizes: "100vw",
  loading: "eager",
  fetchPriority: "high",
  className: "hero-photo",
});
export default function HeroCarousel({ children }: { children: ReactNode }) {
  preload("/hero-media/pool-v1-828/", {
    as: "image",
    type: "image/avif",
    media: mobileHeroMedia,
    imageSrcSet: mobilePoolSrcSet,
    imageSizes: "100vw",
    fetchPriority: "high",
  });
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
    const task = window.setTimeout(warm, 3000);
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
      <link rel="preload" as="image" media="(width > 600px)" href={poolImage.src}
        imageSrcSet={poolImage.srcSet} imageSizes={poolImage.sizes} fetchPriority="high" />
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
            {i === 0 ? (
              <picture>
                <source type="image/avif" media={mobileHeroMedia} srcSet={mobilePoolSrcSet} sizes="100vw" />
                {/* next/image supplies the desktop and fallback attributes above. */}
                <img {...poolImage} alt={slide.alt} onLoad={() => setPrimaryLoaded(true)} />
              </picture>
            ) : (ready.includes(i) || index === i) && (
              <Image
                src={slide.src}
                alt={slide.alt}
                width={slide.width}
                height={slide.height}
                sizes="100vw"
                fetchPriority="low"
                loading="lazy"
                className="hero-photo"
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
