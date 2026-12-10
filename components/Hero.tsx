"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SLIDES = [
  { src: "/img/hero.webp", label: "Garden villas" },
  { src: "/img/lounge-pool.webp", label: "Banana Lounge pool" },
  { src: "/img/wedding-party.webp", label: "Evenings in the garden" },
  { src: "/img/living.webp", label: "Two bedroom villa" },
];
const MS = 7000;
const MAX_R = 12;

const VERT = `attribute vec2 p; varying vec2 v; void main(){ v = p*0.5+0.5; v.y = 1.0-v.y; gl_Position = vec4(p,0.,1.); }`;
const FRAG = `
precision highp float;
varying vec2 v;
uniform sampler2D t0, t1;
uniform vec2 res, s0, s1, mouse;
uniform float time, prog;
uniform vec4 rip[${MAX_R}];
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
vec2 cover(vec2 uv, vec2 img){ float r = res.x/res.y, ir = img.x/img.y;
  vec2 s = r > ir ? vec2(1., ir/r) : vec2(r/ir, 1.);
  return (uv-.5)*s + .5; }
void main(){
  vec2 uv = v;
  float asp = res.x/res.y;
  vec2 off = vec2(0.);
  float shade = 0.;
  for(int i=0;i<${MAX_R};i++){
    vec4 r = rip[i];
    if(r.w <= 0.) continue;
    float age = time - r.z;
    vec2 d = (uv - r.xy) * vec2(asp, 1.);
    float dist = length(d);
    float front = age * .32;
    float ring = exp(-pow((dist - front) * 14., 2.));
    float w = sin((dist - front) * 70.) * ring * exp(-age * 1.1) * r.w;
    off += normalize(d + 1e-5) * w * .011;
    shade += w;
  }
  off += vec2(n(uv*6.+time*.15)-.5, n(uv*6.-time*.12)-.5) * .0035;
  vec2 cam = (mouse - .5) * -.018;
  float z = 1.04 + .015*sin(time*.18);
  vec2 base = (uv - .5)/z + .5 + cam + off;
  float nz = n(uv*4. + time*.2);
  float m = smoothstep(prog*1.3 - .3, prog*1.3, nz*.6 + (1.-uv.x)*.4);
  vec2 wob = vec2(nz-.5) * .08 * sin(prog*3.14159);
  vec4 a = texture2D(t0, cover(base + wob, s0));
  vec4 b = texture2D(t1, cover(base - wob, s1));
  vec4 c = mix(b, a, m);
  c.rgb += shade * .05;
  gl_FragColor = vec4(c.rgb, 1.);
}`;

function load(src: string) {
  return new Promise<HTMLImageElement>((res, rej) => {
    const im = new Image();
    im.decoding = "async";
    im.onload = () => res(im);
    im.onerror = rej;
    im.src = src;
  });
}

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [i, setI] = useState(0);
  const [gl, setGl] = useState(false);
  const api = useRef<{ go: (k: number) => void } | null>(null);

  // WebGL water surface over the real photos
  useEffect(() => {
    const el = root.current!, cv = canvas.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const g = cv.getContext("webgl", { antialias: false, premultipliedAlpha: false });
    if (!g) return;
    let raf = 0, alive = true;
    const sh = (t: number, s: string) => { const o = g.createShader(t)!; g.shaderSource(o, s); g.compileShader(o); return o; };
    const pr = g.createProgram()!;
    g.attachShader(pr, sh(g.VERTEX_SHADER, VERT));
    g.attachShader(pr, sh(g.FRAGMENT_SHADER, FRAG));
    g.linkProgram(pr);
    if (!g.getProgramParameter(pr, g.LINK_STATUS)) return;
    g.useProgram(pr);
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer());
    g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), g.STATIC_DRAW);
    const loc = g.getAttribLocation(pr, "p");
    g.enableVertexAttribArray(loc);
    g.vertexAttribPointer(loc, 2, g.FLOAT, false, 0, 0);
    const U = (n: string) => g.getUniformLocation(pr, n);
    const u = { t0: U("t0"), t1: U("t1"), res: U("res"), s0: U("s0"), s1: U("s1"), mouse: U("mouse"), time: U("time"), prog: U("prog"), rip: U("rip") };

    const texs: { t: WebGLTexture; w: number; h: number }[] = [];
    const mk = (im: HTMLImageElement) => {
      const t = g.createTexture()!;
      g.bindTexture(g.TEXTURE_2D, t);
      g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, im);
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR);
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR);
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE);
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
      return { t, w: im.naturalWidth, h: im.naturalHeight };
    };

    const rip = new Float32Array(MAX_R * 4);
    let ri = 0;
    const t0 = performance.now();
    const now = () => (performance.now() - t0) / 1000;
    const splash = (x: number, y: number, s: number) => { rip.set([x, y, now(), s], ri * 4); ri = (ri + 1) % MAX_R; };
    const st = { cur: 0, next: 0, prog: 0, mouse: [0.5, 0.5], tm: [0.5, 0.5] };
    let tween: gsap.core.Tween | null = null;
    api.current = {
      go: (k: number) => {
        if (!texs[k] || k === st.cur) { setI(k); return; }
        tween?.progress(1);
        st.next = k; st.prog = 0;
        setI(k);
        splash(0.5, 0.55, 1.2);
        tween = gsap.to(st, { prog: 1, duration: 1.9, ease: "power2.inOut", onComplete: () => { st.cur = k; st.prog = 0; } });
      },
    };

    const size = () => {
      const r = cv.getBoundingClientRect(), d = Math.min(window.devicePixelRatio, 2);
      cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d);
      g.viewport(0, 0, cv.width, cv.height);
    };
    size();
    window.addEventListener("resize", size);

    let last = 0;
    const move = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      st.tm = [x, y];
      const t = performance.now();
      if (t - last > 90) { splash(x, y, 0.28); last = t; }
    };
    const down = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest("a,button")) return;
      const r = cv.getBoundingClientRect();
      splash((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height, 1.4);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerdown", down);

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);

    const frame = () => {
      if (!alive) return;
      raf = requestAnimationFrame(frame);
      if (!visible || !texs[st.cur]) return;
      st.mouse[0] += (st.tm[0] - st.mouse[0]) * 0.05;
      st.mouse[1] += (st.tm[1] - st.mouse[1]) * 0.05;
      const a = texs[st.cur], b = texs[st.next] || a;
      g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, a.t); g.uniform1i(u.t0, 0);
      g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_2D, b.t); g.uniform1i(u.t1, 1);
      g.uniform2f(u.res, cv.width, cv.height);
      g.uniform2f(u.s0, a.w, a.h); g.uniform2f(u.s1, b.w, b.h);
      g.uniform2f(u.mouse, st.mouse[0], st.mouse[1]);
      g.uniform1f(u.time, now());
      g.uniform1f(u.prog, st.next === st.cur ? 0 : st.prog);
      g.uniform4fv(u.rip, rip);
      g.drawArrays(g.TRIANGLE_STRIP, 0, 4);
    };

    load(SLIDES[0].src).then((im) => {
      if (!alive) return;
      texs[0] = mk(im);
      setGl(true);
      frame();
      setTimeout(() => splash(0.3, 0.7, 1), 600);
      SLIDES.slice(1).forEach((s, k) => load(s.src).then((im2) => { if (alive) texs[k + 1] = mk(im2); }));
    });

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", size);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerdown", down);
      api.current = null;
    };
  }, []);

  // autoplay
  useEffect(() => {
    const t = setTimeout(() => {
      const k = (i + 1) % SLIDES.length;
      if (api.current) api.current.go(k); else setI(k);
    }, MS);
    return () => clearTimeout(t);
  }, [i]);

  // entrance + scroll
  useEffect(() => {
    const el = root.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.fromTo(".hw-word", { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 2 }, 0.2)
        .from(".hw-word img", { yPercent: 25, duration: 2.2 }, 0.2)
;
      const st = { trigger: el, start: "top top", end: "bottom top", scrub: true };
      gsap.to(".hw-word", { yPercent: -14, opacity: 0.15, ease: "none", scrollTrigger: st });
      gsap.to(".hw-veil", { opacity: 0.6, ease: "none", scrollTrigger: st });
    }, el);
    return () => ctx.revert();
  }, []);

  const go = (k: number) => (api.current ? api.current.go(k) : setI(k));

  return (
    <section
      id="home"
      ref={root}
      className="frame hw"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go((i + 1) % SLIDES.length);
        if (e.key === "ArrowLeft") go((i - 1 + SLIDES.length) % SLIDES.length);
      }}
    >
      {!gl && <div className="hw-still">
        <img key={SLIDES[i].src} src={SLIDES[i].src} alt={SLIDES[i].label} className="on" fetchPriority="high" />
      </div>}
      <canvas ref={canvas} className="hw-gl" aria-hidden />
      <div className="hw-shade" />
      <div className="hw-veil" />

      <div className="hw-grid">
        <h1 className="hw-word">
          <img src="/img/logo-secondary-sand.png" alt="Jellyfish Boutique Villas" width={1320} height={845} />
        </h1>
      </div>
    </section>
  );
}
