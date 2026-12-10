"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

declare global { interface Window { __lenis?: Lenis } }

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const header = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 76;
  const top = id === "home" ? 0 : el.getBoundingClientRect().top + window.scrollY - header;
  if (window.__lenis) window.__lenis.scrollTo(top, { duration: 1.3, lock: true, force: true });
  else window.scrollTo({ top, behavior: "smooth" });
  history.replaceState(null, "", `#${id}`);
}

export default function Motion() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lenis: Lenis | undefined;
    if (!reduce) {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true });
      window.__lenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((t) => lenis!.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    }

    // in-page links
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const id = a.getAttribute("href")!.slice(1);
      if (!id || !document.getElementById(id)) return;
      e.preventDefault();
      window.dispatchEvent(new CustomEvent("nav:close"));
      scrollToId(id);
    };
    document.addEventListener("click", onClick);

    const ctx = gsap.context(() => {
      if (reduce) return;
      // headline line reveals
      gsap.utils.toArray<HTMLElement>("[data-lines]").forEach((el) => {
        gsap.from(el.querySelectorAll(".line-mask > span"), {
          yPercent: 145, rotate: 2, duration: 1.2, ease: "expo.out", stagger: 0.09,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });
      // fade-up groups
      gsap.utils.toArray<HTMLElement>("[data-rise]").forEach((el) => {
        gsap.from(el.children, {
          y: 34, opacity: 0, duration: 1, ease: "power3.out", stagger: 0.08,
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });
      // image clip reveals with 3D tilt-in
      gsap.utils.toArray<HTMLElement>("[data-clip]").forEach((el, i) => {
        gsap.fromTo(el,
          { clipPath: "inset(18% 12% 18% 12%)", rotateX: 8, transformPerspective: 1200 },
          { clipPath: "inset(0% 0% 0% 0%)", rotateX: 0, duration: 1.4, ease: "expo.out", delay: (i % 3) * 0.06,
            scrollTrigger: { trigger: el, start: "top 92%", once: true } });
      });
      // parallax layers (scrubbed, contained inside overflow:clip sections)
      gsap.utils.toArray<HTMLElement>("[data-speed]").forEach((el) => {
        const s = parseFloat(el.dataset.speed || "0.1");
        gsap.fromTo(el, { yPercent: -s * 50 }, {
          yPercent: s * 50, ease: "none",
          scrollTrigger: { trigger: el.closest("section") || el, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
      // flip tiles turn once as they enter, then settle back
      gsap.utils.toArray<HTMLElement>("[data-flipgrid] .flip-in").forEach((el, i) => {
        gsap.fromTo(el, { rotateY: -180 }, {
          rotateY: 0, duration: 1.3, ease: "expo.out", delay: i * 0.08, clearProps: "transform",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });
    });

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    document.fonts?.ready.then(onLoad);

    // land on hash after load
    if (location.hash) setTimeout(() => scrollToId(location.hash.slice(1)), 300);

    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("load", onLoad);
      ctx.revert();
      lenis?.destroy();
      delete window.__lenis;
    };
  }, []);
  return null;
}
