import fs from "node:fs";
import path from "node:path";
import Hero from "@/components/Hero";
import Nav from "@/components/Nav";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Videos from "@/components/Videos";
import { Fx, Reveal, Magnetic } from "@/components/Fx";
import { skills, services } from "@/data/site";

const has = (f: string) => fs.existsSync(path.join(process.cwd(), "public", f));

export default function Home() {
  return (
    <Fx>
      <div className="intro" aria-hidden>
        <div className="font-display text-4xl font-extrabold tracking-[.3em] md:text-7xl">{[..."NAYEEM"].map((c, i) => <span key={i} style={{ animationDelay: `${i * 0.09}s` }}>{c}</span>)}</div>
        <i />
      </div>
      <Nav />
      <main className="relative">
        <Hero photo={has("nayeem.png")} logos={["capcut","chatgpt","claude","muse","cursor"].filter((n) => has(`logos/${n}.png`))} />

        <section id="about">
          <h2>More than just creativity.</h2>
          <Reveal className="grid gap-10 md:grid-cols-[1fr_2fr]">
            <div className="grid aspect-[4/5] place-items-center rounded-t-full border border-white/15 bg-panel text-sm text-muted">Profile photo placeholder</div>
            <div className="space-y-4 text-lg">
              <p>I’m Nayeem, an AI Creator, Web Developer, and Automation Enthusiast. I explore how technology and creativity can work together to transform ideas into reality.</p>
              <p className="text-muted">From AI-powered commercial advertisements to digital experiences and automation workflows, I enjoy building solutions that help businesses grow. Curiosity, continuous learning and a passion for innovation drive my journey.</p>
              <h3 className="text-xl">My approach</h3><p className="text-muted">Understand the goal, pick the right tools, then refine until the message is clear.</p>
              <h3 className="text-xl">My vision</h3><p className="text-muted">Make intelligent digital tools useful for everyday businesses.</p>
              <div className="flex flex-wrap gap-10 pt-4">
                {[["100+", "customers and clients (as reported)"], ["Multiple", "creative projects"], ["AI +", "technology and creativity"]].map(([a, b]) => <div key={a}><strong className="font-display text-4xl text-blue">{a}</strong><p className="text-sm text-muted">{b}</p></div>)}
              </div>
            </div>
          </Reveal>
        </section>

        <Projects />
        <Videos />

        <section id="skills">
          <h2>Skills and tools</h2>
          {skills.map(([group, list]) => (
            <Reveal key={group} className="grid gap-3 border-t border-white/10 py-6 md:grid-cols-[1fr_3fr]">
              <h3 className="text-muted">{group}</h3>
              <ul className="flex flex-wrap gap-x-8 gap-y-2 text-2xl">{list.map((s) => <li key={s} className="transition-colors hover:text-blue">{s}</li>)}</ul>
            </Reveal>
          ))}
        </section>

        <section id="experience">
          <h2>Experience and education</h2>
          <div className="grid gap-10 md:grid-cols-2">
            <div className="space-y-3">
              <p>Creative and technical work with Future Labs (approximately six months)</p>
              <p>Freelance creative projects and client work</p>
              <p>AI-powered advertising production</p>
              <p>Business promotional content creation</p>
              <p className="pt-4 text-muted">Collaborations: Future Labs, Microtech Clinical Lab, Lion Cafe Ltd, Alibaba Management, Friendlymart and Co.</p>
            </div>
            <div className="space-y-6">
              <div><h3 className="text-2xl">B.A. Arabic</h3><p className="text-muted">B.S. Abdur Rahman Crescent University, Chennai. Completed.</p></div>
              <div><h3 className="text-2xl">B.Com</h3><p className="text-muted">Currently pursuing through correspondence.</p></div>
            </div>
          </div>
        </section>

        <section id="services">
          <h2>Services</h2>
          <ul className="grid gap-x-12 md:grid-cols-2">{services.map(([n, d]) => <li key={n} className="border-t border-white/10 py-6"><h3 className="text-xl">{n}</h3><p className="text-muted">{d}</p></li>)}</ul>
        </section>

        <Contact />
      </main>
      <footer className="border-t border-white/10 py-8 text-center text-sm text-muted">Nayeem. Turning ideas into intelligent digital experiences.</footer>
    </Fx>
  );
}
