// Small reusable pieces.
import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";

// Fades content in once when it scrolls into view. Use delay to stagger.
export const Reveal = ({ children, delay = 0, className }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }} transition={{ delay, duration: 0.5 }}>{children}</motion.div>
);

// A link that leans slightly toward the mouse.
export function Magnetic({ children, ...props }) {
  const still = useReducedMotion();
  const x = useSpring(useMotionValue(0)), y = useSpring(useMotionValue(0));
  const move = (e) => {
    if (still || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.2);
    y.set((e.clientY - r.top - r.height / 2) * 0.2);
  };
  return <motion.a className="btn" style={{ x, y }} onPointerMove={move} onPointerLeave={() => { x.set(0); y.set(0); }} {...props}>{children}</motion.a>;
}

// Image with a wipe reveal, or a labelled placeholder of the same shape.
export const Shot = ({ src, label, className = "" }) => (
  <div className={`overflow-hidden rounded-xl border border-rule bg-slate ${className}`}>
    {src ? <motion.img src={src} alt={label} loading="lazy" className="h-full w-full object-cover"
        initial={{ clipPath: "inset(0 100% 0 0)" }} whileInView={{ clipPath: "inset(0 0% 0 0)" }} viewport={{ once: true }} transition={{ duration: 0.7 }} />
      : <div className="dots grid h-full place-items-center p-4 text-center text-mist">{label} (coming soon)</div>}
  </div>
);
