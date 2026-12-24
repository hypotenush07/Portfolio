    // Page order. Text and links live in src/data/content.js.
import { MotionConfig } from "motion/react";
import Chrome from "./components/Chrome";
import { Hero, About } from "./sections/Intro.jsx";
import { Hackathons, Projects } from "./sections/Records";
import Contact from "./sections/Contact";
import data from "./data/content";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div id="top" />
      <Chrome />
      <main id="main"><Hero /><About /><Hackathons /><Projects /><Contact /></main>
      <footer className="p-8 text-center text-mist">{data.name}</footer>
    </MotionConfig>
  );
}
