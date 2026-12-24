import { useRef } from "react";
import { motion, useScroll } from "motion/react";
import data from "../data/content";
import { Reveal, Shot } from "../components/ui";

export function Hackathons() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  return (
    <section id="hackathons" className="wrap">
      <h2 className="h2">Hackathons</h2>
      <ol ref={ref} className="relative space-y-8 pl-8">
        <motion.span aria-hidden="true" className="absolute inset-y-0 left-0 w-0.5 origin-top bg-gold" style={{ scaleY: scrollYProgress }} />
        {data.hackathons.map((h, i) => <li key={h.title} className={i % 2 ? "md:ml-32" : "md:mr-32"}>
          <Reveal className="rounded-xl border border-rule p-6">
            <span className="tag">{h.status}</span><h3 className="text-2xl">{h.title}</h3><p className="text-mist">{h.text}</p>
            {h.link && <a className="mt-2 inline-block underline" href={h.link}>Read more</a>}
          </Reveal>
        </li>)}
      </ol>
    </section>
  );
}

export function Projects() {
  const a = data.agrishare, c = data.concept, w = data.workshop;
  return (<>
    <section id="projects" className="bg-slate"><div className="wrap">
      <h2 className="h2">Projects and explorations</h2>
      <Reveal className="grid items-end gap-8 md:grid-cols-2">
        <div><p className="tag">Team project</p><h3 className="text-[clamp(3rem,9vw,6rem)]">AgriShare</h3><p className="text-xl">{a.summary}</p></div>
        <a
  href="https://agrisharep2p.vercel.app/"
  target="_blank"
  rel="noopener noreferrer"
  className="text-gold underline"
>
  Visit AgriShare website
</a>
      </Reveal>
      <div className="mt-16 grid gap-10 md:grid-cols-2">
        <Reveal><h4 className="mb-4 font-display text-2xl">My contribution</h4>
          <ul>{a.contributions.map((t) => <li key={t} className="border-b border-rule py-4">{t}</li>)}</ul></Reveal>
        <Reveal delay={0.1}><p className="tag">Qualified: internal round</p>
          <p className="font-display text-7xl text-gold">Top 100</p>
          <p className="text-xl">out of 300+ teams, Smart India Hackathon</p></Reveal>
      </div>
    </div></section>
    <section id="concept" className="wrap">
      <Reveal className="max-w-2xl rounded-xl border border-dashed border-edge p-6 md:ml-auto">
        <p className="tag">Concept: participated, not continued</p>
        <h3 className="my-2 text-2xl">{c.title}</h3>
        <details><summary className="min-h-11 cursor-pointer py-2 underline">About the concept</summary><p>{c.text}</p></details>
        <p className="mt-3 text-mist">{c.note}</p>
      </Reveal>
    </section>
    <section id="workshops" className="ruled"><div className="wrap grid items-center gap-10">
      <Reveal><h2 className="h2">Workshops</h2><p className="tag">Attended</p><h3 className="text-2xl">{w.title}</h3><p className="text-mist">{w.text}</p></Reveal>
    </div></section>
    <section id="exploring" className="wrap">
      <h2 className="h2">What I’m exploring</h2>
      <ul>{data.interests.map((t, i) => <li key={t}><Reveal delay={i * 0.08} className="border-b border-rule py-4 font-display text-3xl md:text-5xl">{t}</Reveal></li>)}</ul>
      <p className="mt-8 text-mist">Financial domain interests: {data.finance.join(", ")}.</p>
    </section>
  </>);
}
