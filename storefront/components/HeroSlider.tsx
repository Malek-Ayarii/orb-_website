"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, useSyncExternalStore, type CSSProperties, type PointerEvent } from "react";
import { fill } from "@/lib/i18n";
import { Icon } from "./Icon";
import { useLang } from "./Language";

export type Slide = {
  title: string;
  sub: string;
  image: string;
  /** The colour band the photo fades into; text on it is ink ("light") or ivory ("dark"). */
  field: string;
  tone: "light" | "dark";
  /** Where the photo's subject sits, so the crop keeps it. */
  focus?: string;
  actions: { label: string; href: string }[];
};

const REDUCED = "(prefers-reduced-motion: reduce)";
function watchMotion(onChange: () => void) {
  const query = matchMedia(REDUCED);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/** Each slide shows for as long as its progress line takes to fill: see .slider-fill in globals.css. */
export function HeroSlider({ slides }: { slides: Slide[] }) {
  const { lang, t } = useLang();
  const s = t.home.slider;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  // With reduced motion nothing animates, so the slides wait for the visitor and there is nothing to pause.
  const still = useSyncExternalStore(watchMotion, () => matchMedia(REDUCED).matches, () => false);
  const playing = !paused && !still;
  const swipe = useRef<number | null>(null);
  const go = (to: number) => setIndex((to + slides.length) % slides.length);
  const rtl = lang === "ar";

  const onPointerDown = (e: PointerEvent) => { swipe.current = e.pointerType === "touch" ? e.clientX : null; };
  const onPointerUp = (e: PointerEvent) => {
    if (swipe.current === null) return;
    const dx = e.clientX - swipe.current;
    swipe.current = null;
    if (Math.abs(dx) > 48) go(index + ((dx < 0) !== rtl ? 1 : -1));
  };

  const active = slides[index];
  return (
    <section
      className="slider"
      aria-roledescription="carousel"
      aria-label={s.label}
      data-tone={active.tone}
      data-playing={playing || undefined}
      style={{ "--field": active.field } as CSSProperties}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
    >
      <div className="slider-track" aria-live={playing ? "off" : "polite"}>
        {slides.map((slide, i) => {
          const Title = i === 0 ? "h1" : "h2";
          const current = i === index;
          return (
            <div
              key={slide.image}
              className="slide"
              role="group"
              aria-roledescription="slide"
              aria-label={fill(s.of, { n: i + 1, total: slides.length })}
              data-current={current || undefined}
              aria-hidden={!current}
              inert={!current}
            >
              <div className="slide-photo">
                <Image src={slide.image} alt="" fill preload={i === 0} sizes="(max-width: 760px) 100vw, 920px" style={{ objectPosition: slide.focus }} />
              </div>
              <div className="wrap slide-text">
                <Title>{slide.title}</Title>
                <p>{slide.sub}</p>
                <div className="slide-actions">
                  {slide.actions.map((a, j) => <Link key={a.href} href={a.href} className={`button ${j === 0 ? "slide-primary" : "slide-secondary"}`}>{a.label}</Link>)}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="wrap slider-controls">
        <ol className="slider-dots">
          {slides.map((slide, i) => (
            <li key={slide.image}>
              <button type="button" aria-current={i === index || undefined} aria-label={`${fill(s.of, { n: i + 1, total: slides.length })} : ${slide.title}`} onClick={() => go(i)}>
                <span className="slider-fill" key={i === index ? index : undefined} onAnimationEnd={i === index ? () => go(index + 1) : undefined} />
              </button>
            </li>
          ))}
        </ol>
        <div className="slider-buttons">
          <button type="button" className="slider-prev" aria-label={s.prev} onClick={() => go(index - 1)}><Icon name="chevron" size={20} /></button>
          {!still && <button type="button" aria-label={playing ? s.pause : s.play} onClick={() => setPaused(playing)}><Icon name={playing ? "pause" : "play"} size={18} /></button>}
          <button type="button" aria-label={s.next} onClick={() => go(index + 1)}><Icon name="chevron" size={20} /></button>
        </div>
      </div>
    </section>
  );
}
