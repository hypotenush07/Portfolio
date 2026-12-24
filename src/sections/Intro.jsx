import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import data from "../data/content";
import { Reveal, Magnetic } from "../components/ui";
export function Hero() {
  const still = useReducedMotion();
  const { scrollY } = useScroll();
  const drift = useTransform(scrollY, [0, 800], [0, 80]);
  const rise = (delay) => ({ initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 }, transition: { delay, duration: 0.6 } });
  return (
    <div className="relative overflow-hidden">
      <motion.div aria-hidden="true" className="dots absolute -inset-24" style={{ y: still ? 0 : drift }} />
      <div className="wrap relative grid min-h-screen items-center gap-10">
        <div>
          <motion.h1 {...rise(0.1)} className="text-[clamp(2.75rem,8vw,5.5rem)] leading-[1.05]">{data.headline}</motion.h1>
          <motion.p {...rise(0.25)} className="my-8 max-w-xl text-lg text-mist md:text-xl">{data.intro}</motion.p>
          <motion.div {...rise(0.4)} className="flex flex-wrap gap-4">
            <Magnetic href="#hackathons">View records</Magnetic>
            <Magnetic href="#contact">Contact me</Magnetic>
            {data.resume && <Magnetic href={data.resume} download>Download resume</Magnetic>}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export function About() {
  const e = data.education;
  return (<>
    <section id="about" className="bg-slate"><div className="wrap grid gap-10 md:grid-cols-[1fr_1.3fr]">
      <h2 className="h2">About me</h2>
      <Reveal>{data.about.map((p) => <p key={p} className="mb-5 text-lg">{p}</p>)}
        <p className="border-l-2 border-gold pl-5 font-display text-2xl">How I like to work: {data.strengths.join(", ").toLowerCase()}.</p>
      </Reveal>
    </div></section>
    <section id="education" className="wrap">
      <h2 className="h2">Education</h2>
      <Reveal className="grid gap-6 border-y border-rule py-8 md:grid-cols-2">
        <p className="font-display text-5xl text-gold md:text-7xl">{e.years}</p>
        <div><h3 className="text-2xl">{e.degree}</h3><p>{e.place}. {e.note}.</p><p className="mt-3 text-mist">Coursework: {(e.courses ?? []).join(" and ")}</p></div>
      </Reveal>
    </section>
    <section id="skills" className="ruled"><div className="wrap">
      <h2 className="h2">Technical skills</h2>
      <div className="grid gap-4 md:grid-cols-5">
        {data.skills.map((s, i) => <Reveal key={s.group} delay={i * 0.08} className={`rounded-xl border border-rule bg-ink p-6 ${["md:col-span-3", "md:col-span-2", "md:col-span-5"][i % 3]}`}>
          <h3 className="mb-3 text-2xl">{s.group}</h3>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-mist">{s.items.map((t) => <li key={t}>{t}</li>)}</ul>
        </Reveal>)}
      </div>
    </div></section>
  </>);
}
