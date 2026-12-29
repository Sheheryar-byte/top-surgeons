"use client";
import { useState } from "react";
import { motion, MotionConfig, useScroll } from "framer-motion";

export default function HeaderClient({ nav }) {
  const [menu, setMenu] = useState(false);
  const { scrollYProgress } = useScroll();

  return (
    <MotionConfig reducedMotion="user">
      <header className="top">
        <motion.div
          className="progress"
          aria-hidden="true"
          style={{ scaleX: scrollYProgress }}
        />
        <a className="logo" href="#home">
          <i aria-hidden="true" />
          Eye Surgeons Pakistan
        </a>
        <button
          type="button"
          className="burger btn"
          aria-expanded={menu}
          aria-controls="primary-nav"
          onClick={() => setMenu(!menu)}
        >
          Menu
        </button>
        <nav
          id="primary-nav"
          aria-label="Primary navigation"
          className={menu ? "open" : ""}
          onClick={() => setMenu(false)}
        >
          {nav.map(([label, id]) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
        </nav>
        <a className="btn contact" href="#contact">
          Contact
        </a>
      </header>
    </MotionConfig>
  );
}
