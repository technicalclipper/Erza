"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { slides } from "./slides";

const W = 1920;
const H = 1080;
const MOBILE_BELOW = 900; // px; narrower screens get the scrolling mobile view
const MOBILE_CANVAS = 720; // px; slides are laid out at this width, then zoomed to the screen

export default function Deck() {
  const [i, setI] = useState(0);
  const [scale, setScale] = useState(1);
  const [mobile, setMobile] = useState(false);
  const [zoom, setZoom] = useState(1);
  const touch = useRef<number | null>(null);

  const go = useCallback((n: number) => {
    const c = Math.max(0, Math.min(slides.length - 1, n));
    setI(c);
    history.replaceState(null, "", `#${c + 1}`);
  }, []);

  useEffect(() => {
    const fromHash = () => {
      const n = parseInt(location.hash.slice(1), 10);
      if (n >= 1 && n <= slides.length) setI(n - 1);
    };
    fromHash();
    const fit = () => {
      setScale(Math.min(innerWidth / W, innerHeight / H));
      setMobile(innerWidth < MOBILE_BELOW);
      setZoom(innerWidth / MOBILE_CANVAS);
    };
    fit();
    addEventListener("resize", fit);
    addEventListener("hashchange", fromHash);
    return () => {
      removeEventListener("resize", fit);
      removeEventListener("hashchange", fromHash);
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowRight", "ArrowDown", "PageDown", " ", "Enter"].includes(e.key)) {
        e.preventDefault();
        go(i + 1);
      } else if (["ArrowLeft", "ArrowUp", "PageUp", "Backspace"].includes(e.key)) {
        e.preventDefault();
        go(i - 1);
      } else if (e.key === "Home") go(0);
      else if (e.key === "End") go(slides.length - 1);
      else if (e.key === "f") {
        if (document.fullscreenElement) document.exitFullscreen();
        else document.documentElement.requestFullscreen();
      }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [i, go]);

  if (mobile) {
    return (
      <div className="viewport m">
        <div className="mstage" style={{ zoom }}>
          {slides.map((s) => (
            <section key={s.id} className={`slide ${s.cls} on`}>
              {s.render()}
            </section>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      className="viewport"
      onClick={(e) => go(e.clientX < innerWidth / 3 ? i - 1 : i + 1)}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touch.current === null) return;
        const dx = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 40) go(dx < 0 ? i + 1 : i - 1);
        touch.current = null;
      }}
    >
      <div className="stage" style={{ transform: `translate(-50%, -50%) scale(${scale})` }}>
        {slides.map((s, n) => (
          <section
            key={s.id}
            className={`slide ${s.cls}${n === i ? " on" : ""}`}
            aria-hidden={n !== i}
          >
            {s.render()}
          </section>
        ))}
      </div>
      <nav className="hud" onClick={(e) => e.stopPropagation()}>
        {slides.map((s, n) => (
          <button key={s.id} className={n === i ? "on" : ""} onClick={() => go(n)} aria-label={`Slide ${n + 1}`} />
        ))}
      </nav>
    </div>
  );
}
