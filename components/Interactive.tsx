"use client";
import { useCallback, useEffect, useRef, useState } from "react";

function useCycle(n: number, ms: number) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((v) => (v + 1) % n), ms);
    return () => clearInterval(t);
  }, [n, ms, paused, i]);
  const go = useCallback((d: number) => setI((v) => (v + d + n) % n), [n]);
  return { i, setI, go, setPaused };
}

export function Slider({ images, label, delay = 0 }: { images: string[]; label: string; delay?: number }) {
  const { i, go, setPaused } = useCycle(images.length, 4800 + delay);
  const startX = useRef<number | null>(null);
  return (
    <div
      className="slider"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onPointerDown={(e) => (startX.current = e.clientX)}
      onPointerUp={(e) => {
        if (startX.current === null) return;
        const dx = e.clientX - startX.current;
        if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        startX.current = null;
      }}
      aria-roledescription="carousel"
      aria-label={label}
    >
      {images.map((src, k) => (
        <div key={src} className={`slide ${k === i ? "on" : ""}`} aria-hidden={k !== i}>
          <img src={src} alt={`${label}, photo ${k + 1}`} loading={k === 0 ? "eager" : "lazy"} draggable={false} />
        </div>
      ))}
    </div>
  );
}

export function Panels({ items }: { items: { title: string; text: string; img: string }[] }) {
  const [on, setOn] = useState(0);
  return (
    <div className="panels">
      {items.map((it, k) => (
        <button
          key={it.title}
          className={`panel ${on === k ? "on" : ""}`}
          onMouseEnter={() => setOn(k)}
          onFocus={() => setOn(k)}
          onClick={() => setOn(k)}
          aria-expanded={on === k}
          style={{ textAlign: "left" }}
        >
          <img src={it.img} alt={it.title} loading="lazy" />
          <span className="panel-txt">
            <h3>{it.title}</h3>
            <p>{it.text}</p>
          </span>
        </button>
      ))}
    </div>
  );
}

export function Quotes({ items }: { items: { q: string; by: string; img: string }[] }) {
  const { i, go, setPaused } = useCycle(items.length, 6500);
  return (
    <>
      <div className="quotes" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} aria-live="polite">
        {items.map((it, k) => (
          <blockquote key={it.by} className={`quote ${k === i ? "on" : ""}`} aria-hidden={k !== i} style={{ margin: 0 }}>
            <p>&ldquo;{it.q}&rdquo;</p>
            <cite>{it.by}</cite>
          </blockquote>
        ))}
      </div>
      <div className="rev-strip">
        {items.map((it, k) => (
          <button key={it.by} className={k === i ? "on" : ""} onClick={() => go(k - i)} aria-label={`Read review by ${it.by}`}>
            <img src={it.img} alt="" loading="lazy" />
          </button>
        ))}
      </div>
    </>
  );
}

/* tilt for hero card: follows pointer in 3D */
export function Tilt({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      className={className}
      onPointerMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        ref.current!.style.transform = `perspective(900px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`;
      }}
      onPointerLeave={() => { ref.current!.style.transform = ""; }}
      style={{ transition: "transform .6s cubic-bezier(.22,1,.36,1)" }}
    >
      {children}
    </div>
  );
}

export function FlipTile({ front, title, text, wide }: { front: string; title: string; text: string; wide?: boolean }) {
  const [f, setF] = useState(false);
  return (
    <div className={`flip ${wide ? "wide" : ""} ${f ? "flipped" : ""}`} tabIndex={0} onClick={() => setF(!f)} onKeyDown={(e) => e.key === "Enter" && setF(!f)}>
      <div className="flip-in">
        <div className="flip-face tile-front">
          <img src={front} alt={title} loading="lazy" />
          <h3>{title}</h3>
        </div>
        <div className="flip-face flip-back tile-back">
          <h3>{title}</h3>
          <p>{text}</p>
        </div>
      </div>
    </div>
  );
}
