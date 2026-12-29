"use client";
import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import data from "@/data/videos.json";

type Video = { file: string; title: string; category: string; description: string; poster: string };
const videos: Video[] = data;
const url = (f: string) => `/projects/ai-videos/${encodeURIComponent(f)}`;

function Card({ v, onPlay }: { v: Video; onPlay: () => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  const [near, setNear] = useState(false);
  const [ratio, setRatio] = useState(16 / 9);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: "200px" });
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);
  return (
    <button ref={ref} onClick={onPlay} aria-label={`Play ${v.title}`} className="group mb-8 block w-full break-inside-avoid text-left">
      <span className="relative block overflow-hidden rounded-2xl bg-gradient-to-br from-blue/20 to-violet/20" style={{ aspectRatio: ratio }}>
        {near && (v.poster
          ? <img src={url(v.poster)} alt="" onLoad={(e) => setRatio(e.currentTarget.naturalWidth / e.currentTarget.naturalHeight)} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          : <video src={`${url(v.file)}#t=0.5`} muted playsInline preload="metadata" onLoadedMetadata={(e) => setRatio(e.currentTarget.videoWidth / e.currentTarget.videoHeight || 16 / 9)} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />)}
        <span className="absolute inset-0 grid place-items-center"><span className="rounded-full bg-ink/70 p-4 transition group-hover:scale-110 group-hover:bg-blue"><Play fill="currentColor" /></span></span>
      </span>
      <span className="mt-3 block break-words font-display text-xl">{v.title}</span>
      <span className="block text-sm text-violet">{v.category}</span>
      {v.description && <span className="block text-muted">{v.description}</span>}
    </button>
  );
}

export default function Videos() {
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState<Video | null>(null);
  const [failed, setFailed] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const cats = ["All", ...Array.from(new Set(videos.map((v) => v.category)))];
  return (
    <section id="videos">
      <h2>AI videos and advertisements</h2>
      {!videos.length && <p className="text-muted">Videos coming soon.</p>}
      {videos.length > 0 && <div className="mb-10 flex flex-wrap gap-3">{cats.map((c) => <button key={c} aria-pressed={filter === c} onClick={() => setFilter(c)} className={`btn ${filter === c ? "btn-main" : ""}`}>{c}</button>)}</div>}
      <div className="gap-6 sm:columns-2 lg:columns-3">
        {videos.filter((v) => filter === "All" || v.category === filter).map((v) => <Card key={v.file} v={v} onPlay={() => { setFailed(false); setActive(v); dialog.current?.showModal(); }} />)}
      </div>
      <dialog ref={dialog} onClose={() => setActive(null)} className="w-[min(94vw,56rem)] rounded-2xl bg-panel p-4 text-snow backdrop:bg-black/90">
        {active && <>
          <video key={active.file} src={url(active.file)} controls autoPlay playsInline onError={() => setFailed(true)} className="mx-auto max-h-[70vh] max-w-full" />
          {failed && <p role="alert">This video could not play. Export it as H.264 MP4 and try again.</p>}
          <div className="mt-3 flex items-center justify-between gap-3"><p>{active.title}</p><button className="btn" onClick={() => dialog.current?.close()}>Close</button></div>
        </>}
      </dialog>
    </section>
  );
}
