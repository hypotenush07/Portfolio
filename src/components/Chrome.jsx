// Things that float over the page: loader, navigation, progress bar, cursor ring, back to top.
import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValue, useMotionValueEvent, useReducedMotion } from "motion/react";
import data from "../data/content";

const links = ["About", "Skills", "Hackathons", "Projects", "Contact"];

export default function Chrome() {
  const still = useReducedMotion();
  const { scrollY, scrollYProgress } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [deep, setDeep] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [loading, setLoading] = useState(() => { try { return !sessionStorage.getItem("seen"); } catch { return true; } });
  const [ring, setRing] = useState(false);
  const x = useMotionValue(-100), y = useMotionValue(-100);

  useMotionValueEvent(scrollY, "change", (v) => {
    setHidden(v > scrollY.getPrevious() && v > 200);
    setDeep(v > window.innerHeight);
  });

  useEffect(() => {
    const t = setTimeout(() => { setLoading(false); try { sessionStorage.setItem("seen", "1"); } catch {} }, 800);
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-40% 0px -55%" });
    document.querySelectorAll("section[id]").forEach((s) => io.observe(s));
    const move = (e) => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX - 16); y.set(e.clientY - 16);
      setRing(!!e.target.closest("a, button, summary"));
    };
    const key = (e) => e.key === "Escape" && setOpen(false);
    addEventListener("pointermove", move); addEventListener("keydown", key);
    return () => { clearTimeout(t); io.disconnect(); removeEventListener("pointermove", move); removeEventListener("keydown", key); };
  }, []);

  return (<>
    <a href="#main" className="btn sr-only focus:not-sr-only focus:fixed focus:z-50 focus:bg-ink">Skip to content</a>
    <AnimatePresence>
      {loading && !still && (
        <motion.div exit={{ opacity: 0 }} className="fixed inset-0 z-40 grid place-items-center bg-ink" aria-hidden="true">
          <div className="text-center font-display text-6xl">AT<motion.div className="h-0.5 origin-left bg-gold" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.7 }} /></div>
        </motion.div>)}
    </AnimatePresence>
    <header onFocus={() => setHidden(false)} className={`fixed inset-x-0 top-0 z-30 border-b border-rule bg-ink/95 transition-transform ${hidden && !open ? "-translate-y-full" : ""}`}>
      <nav className="mx-auto flex max-w-[1140px] flex-wrap items-center justify-between gap-2 px-5 py-3">
        <a href="#top" className="font-display text-xl">{data.name}</a>
        <button className="min-h-11 px-3 md:hidden" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
        <ul className={`${open ? "flex" : "hidden"} w-full flex-col md:flex md:w-auto md:flex-row md:items-center md:gap-6`}>
          {links.map((l) => <li key={l}><a href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}
            className={`block py-2 ${active === l.toLowerCase() ? "text-gold underline underline-offset-8" : ""}`}>{l}</a></li>)}
          {data.resume && <li><a className="btn" href={data.resume} download>Download resume</a></li>}
        </ul>
      </nav>
      <motion.div className="h-0.5 origin-left bg-gold" style={{ scaleX: scrollYProgress }} />
    </header>
    {!still && <motion.div aria-hidden="true" style={{ x, y }} className={`pointer-events-none fixed left-0 top-0 z-50 h-8 w-8 rounded-full border border-gold ${ring ? "opacity-100" : "opacity-0"}`} />}
    {deep && <a href="#top" className="btn fixed bottom-4 right-4 z-30 bg-ink">Back to top</a>}
  </>);
}
