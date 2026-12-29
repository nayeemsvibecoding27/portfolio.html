"use client";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { categories, projects, type Project } from "@/data/site";

function Preview({ p, full }: { p: Project; full?: boolean }) {
  if (p.video) return <video src={p.video} poster={p.image} controls={full} muted={!full} playsInline preload="metadata" className="aspect-video w-full object-cover" />;
  if (p.image) return <img src={p.image} alt={p.name} loading="lazy" className="aspect-video w-full object-cover transition-transform duration-700 group-hover:scale-105" />;
  return <div className="grid aspect-video w-full place-items-center bg-gradient-to-br from-blue/20 to-violet/20 text-sm text-muted">Preview placeholder</div>;
}

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState<Project | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const shown = projects.filter((p) => filter === "All" || p.category === filter);
  return (
    <section id="projects">
      <h2>Selected work</h2>
      <div className="mb-10 flex flex-wrap gap-3">
        {["All", ...categories].map((c) => <button key={c} aria-pressed={filter === c} onClick={() => setFilter(c)} className={`btn ${filter === c ? "btn-main" : ""}`}>{c}</button>)}
      </div>
      <div className="grid gap-x-6 gap-y-12 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {shown.map((p, i) => (
            <motion.button layout key={p.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ delay: i * 0.08 }}
              onClick={() => { setActive(p); dialog.current?.showModal(); }} className="group text-left">
              <div className="overflow-hidden rounded-2xl"><Preview p={p} /></div>
              <h3 className="mt-4 text-2xl font-semibold group-hover:text-blue">{p.name}</h3>
              <p className="text-muted">{p.summary}</p>
              <p className="mt-2 text-sm text-violet">{p.type}, {p.status.toLowerCase()}</p>
            </motion.button>
          ))}
        </AnimatePresence>
      </div>
      <dialog ref={dialog} onClose={() => setActive(null)} className="max-h-[90vh] w-[min(92vw,42rem)] overflow-auto rounded-2xl bg-panel p-6 text-snow backdrop:bg-black/80">
        {active && <>
          <Preview p={active} full />
          <h3 className="mt-5 text-2xl font-semibold">{active.name}</h3>
          <p className="text-sm text-violet">{active.category}, {active.status.toLowerCase()}</p>
          <p className="my-4 text-muted">{active.details}</p>
          <p className="mb-5 text-sm">Tools: {active.tools.join(", ")}</p>
          <div className="flex flex-wrap items-center gap-3">
            {active.demo ? <a className="btn btn-main" href={active.demo} target="_blank" rel="noreferrer">Live demo</a> : <span className="text-sm text-muted">Demo link not added yet.</span>}
            {active.repo && <a className="btn" href={active.repo} target="_blank" rel="noreferrer">GitHub</a>}
            <button className="btn ml-auto" onClick={() => dialog.current?.close()}>Close</button>
          </div>
        </>}
      </dialog>
    </section>
  );
}
