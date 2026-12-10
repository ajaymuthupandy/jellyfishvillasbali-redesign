"use client";
import { useEffect, useState } from "react";

import { NAV } from "@/lib/nav";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener("nav:close", close);
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    document.querySelectorAll("main > section[id]").forEach((s) => io.observe(s));
    return () => { window.removeEventListener("nav:close", close); io.disconnect(); };
  }, []);

  return (
    <>
      <header className="header">
        <a href="#home" className="logo" aria-label="Jellyfish Villas home">
          <img src="/img/logo-word-sand.png" alt="Jellyfish Boutique Villas, Bingin Bali" width={1364} height={403} />
        </a>
        <nav className="nav" aria-label="Main">
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={active === id ? "active" : ""}>{label}</a>
          ))}
        </nav>
        <a href="#contact" className="btn"><span>Book your stay</span></a>
        <button className={`burger ${open ? "open" : ""}`} aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <i /><i />
        </button>
      </header>
      <div className={`drawer ${open ? "open" : ""}`}>
        {NAV.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
      </div>
    </>
  );
}
