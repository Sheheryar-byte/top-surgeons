"use client";
import { useRef } from "react";
import { motion, MotionConfig, useScroll } from "framer-motion";

export default function Steps({ steps }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  return (
    <MotionConfig reducedMotion="user">
      <section id="choose" className="choose" aria-labelledby="choose-heading">
        <h2 id="choose-heading">How to Choose a Qualified Eye Doctor in Pakistan</h2>
        <div className="steps-track" ref={ref}>
          <motion.span className="beam" aria-hidden="true" style={{ scaleY: scrollYProgress }} />
          <ol>
            {steps.map(([title, text]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </MotionConfig>
  );
}
