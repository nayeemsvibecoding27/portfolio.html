"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react";
const links = ["Home", "About", "Projects", "Videos", "Skills", "Services", "Contact"];
export default function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-6 py-4">
        <a href="#home" className="font-display text-xl font-extrabold">NAYEEM</a>
        <button className="md:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        <ul className={`${open ? "flex" : "hidden"} w-full flex-col gap-4 pt-4 text-sm md:flex md:w-auto md:flex-row md:gap-8 md:pt-0`}>
          {links.map((l) => <li key={l}><a href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)} className="relative after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-blue after:transition-all hover:after:w-full">{l}</a></li>)}
        </ul>
      </nav>
    </header>
  );
}
