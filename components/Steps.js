"use client";
import { useRef } from "react";
import { motion, useScroll } from "framer-motion";

export default function Steps({ steps }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  return (
    <section id="choose" className="choose">
      <h2>How to Choose a Qualified Eye Doctor in Pakistan</h2>
      <ol ref={ref}>
        <motion.i className="beam" style={{ scaleY: scrollYProgress }} />
        {steps.map(([title, text]) => (
          <motion.li key={title} initial={{ opacity: .2, filter: "blur(6px)" }} whileInView={{ opacity: 1, filter: "blur(0px)" }} viewport={{ margin: "0px 0px -25% 0px" }}>
            <h3>{title}</h3><p>{text}</p>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
