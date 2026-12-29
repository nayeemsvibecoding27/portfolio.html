"use client";
import { motion, MotionConfig, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import Lenis from "lenis";
import { useEffect } from "react";

export function Fx({ children }: { children: React.ReactNode }) {
  const x = useMotionValue(-500), y = useMotionValue(-500), reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const lenis = new Lenis({ autoRaf: true, anchors: true, prevent: (n) => n.tagName === "DIALOG" });
    const move = (e: PointerEvent) => { x.set(e.clientX - 200); y.set(e.clientY - 200); };
    window.addEventListener("pointermove", move);
    return () => { lenis.destroy(); window.removeEventListener("pointermove", move); };
  }, [reduce, x, y]);
  return (
    <MotionConfig reducedMotion="user">
      <motion.div aria-hidden style={{ x, y }} className="pointer-events-none fixed left-0 top-0 z-0 hidden h-[400px] w-[400px] rounded-full bg-blue/10 blur-3xl md:block" />
      {children}
    </MotionConfig>
  );
}

export function Reveal({ children, className }: { children: React.ReactNode; className?: string }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>{children}</motion.div>;
}

export function Magnetic({ children }: { children: React.ReactNode }) {
  const x = useSpring(0), y = useSpring(0), reduce = useReducedMotion();
  return (
    <motion.span className="inline-block" style={{ x, y }}
      onPointerMove={(e) => { if (reduce || e.pointerType !== "mouse") return; const r = e.currentTarget.getBoundingClientRect(); x.set((e.clientX - r.x - r.width / 2) * 0.25); y.set((e.clientY - r.y - r.height / 2) * 0.25); }}
      onPointerLeave={() => { x.set(0); y.set(0); }}>{children}</motion.span>
  );
}
