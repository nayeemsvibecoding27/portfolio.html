"use client";
import { useEffect, useRef, type CSSProperties } from "react";
import Image from "next/image";
import gsap from "gsap";
import { Magnetic } from "./Fx";

// name, logo file, left %, top %, depth
const apps = [["CapCut", "capcut", 4, 14, 40], ["ChatGPT", "chatgpt", 80, 9, 28], ["Claude", "claude", 0, 56, 22], ["Muse AI", "muse", 82, 49, 48], ["Cursor", "cursor", 72, 77, 34]] as const;

export default function Hero({ photo, logos }: { photo: boolean; logos: string[] }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current!, mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({ delay: 1.5, defaults: { ease: "power3.out" } })
        .from(el.querySelectorAll(".h-type"), { opacity: 0, z: -500, rotateX: 45, duration: 1, stagger: 0.15 })
        .from(el.querySelector(".h-photo"), { opacity: 0, y: 80, scale: 0.94, duration: 0.9 }, "-=0.5")
        .from(el.querySelectorAll(".h-icon"), { opacity: 0, scale: 0, x: (i) => (apps[i][2] < 50 ? -160 : 160), duration: 0.8, stagger: 0.1 }, "-=0.4");
      const move = (e: PointerEvent) => {
        el.style.setProperty("--mx", String(e.clientX / innerWidth - 0.5));
        el.style.setProperty("--my", String(e.clientY / innerHeight - 0.5));
      };
      el.addEventListener("pointermove", move);
      return () => el.removeEventListener("pointermove", move);
    });
    return () => mm.revert();
  }, []);
  const shift = (d: number) => ({ "--d": `${d}px` }) as CSSProperties;
  return (
    <div id="home" ref={root} className="hero">
      {Array.from({ length: 24 }, (_, i) => <span key={i} aria-hidden className="dot" style={{ left: `${(i * 41) % 100}%`, top: `${(i * 67) % 90}%`, animationDelay: `-${i % 9}s` }} />)}
      <div className="stage">
        <div aria-hidden className="par type" style={shift(-24)}>
          <p className="h-type">GRAPHIC<br />DESIGNER</p>
          <p className="h-type">AI CREATOR</p>
        </div>
        <div className="par portrait" style={shift(14)}>
          <div className="h-photo relative h-full">
            {photo ? <Image src="/nayeem.png" alt="Portrait of Nayeem" fill priority sizes="(max-width: 768px) 80vw, 460px" className="object-contain object-bottom" />
              : <div className="grid h-full place-items-center rounded-t-full border border-emerald-300/30 bg-emerald-950/80 text-sm">Add public/nayeem.png</div>}
          </div>
        </div>
        {apps.map(([name, file, left, top, depth], i) => (
          <div key={name} className="par app" style={{ ...shift(depth), left: `${left}%`, top: `${top}%` }}>
            <div className="h-icon">
              <div className="tile" style={{ animationDelay: `-${i * 1.3}s` }} title={name}>
                {logos.includes(file) ? <img src={`/logos/${file}.png`} alt={name} className="h-3/5 w-3/5 object-contain" /> : <span>{name}</span>}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <h1 className="text-6xl font-extrabold md:text-8xl">NAYEEM</h1>
        <p className="mt-3 text-sm font-semibold text-emerald-300 md:text-base">AI CREATOR • GRAPHIC DESIGNER • WEB DEVELOPER • AUTOMATION SPECIALIST</p>
        <p className="mt-3 text-emerald-50/80">Creative Ideas. Intelligent Technology. Digital Experiences.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-4">
          <Magnetic><a className="btn border-emerald-400 bg-emerald-400 text-emerald-950" href="#projects">Explore My Work</a></Magnetic>
          <Magnetic><a className="btn" href="#contact">Let’s Work Together</a></Magnetic>
        </div>
      </div>
    </div>
  );
}
