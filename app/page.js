"use client";
import { useState } from "react";
import { motion, AnimatePresence, MotionConfig, useScroll } from "framer-motion";
import EyeHero from "../components/EyeHero";
import Doctor from "../components/Doctor";
import Steps from "../components/Steps";
import data from "../data/content.json";

const cities = ["All", "Rawalpindi", "Islamabad", "Lahore", "Karachi", "Peshawar"];
const nav = [["Home", "home"], ["About", "about"], ["How to choose", "choose"], ["Surgeons", "surgeons"]];
const points = [["Specialist care for your eyes", data.lead], ["A city-by-city guide", data.guide], ["Disclaimer", data.disclaimer]];
const fields = [
  ["Cataract and refractive", "Cataract surgery and LASIK or SMILE laser vision correction."],
  ["Vitreoretinal", "Surgery for retinal conditions."],
  ["Paediatric and oculoplastic", "Children’s eye care and eyelid surgery."],
];
const Logo = () => <a className="logo" href="#home"><i />Eye Surgeons Pakistan</a>;

export default function Page() {
  const [city, setCity] = useState("All");
  const [point, setPoint] = useState(0);
  const [menu, setMenu] = useState(false);
  const { scrollYProgress } = useScroll();
  const shown = data.doctors.map((d, id) => ({ d, id })).filter(({ d }) => city === "All" || d.filter.includes(city));

  return (
    <MotionConfig reducedMotion="user">
      <header className="top">
        <motion.div className="progress" style={{ scaleX: scrollYProgress }} />
        <Logo />
        <button className="burger btn" aria-expanded={menu} onClick={() => setMenu(!menu)}>Menu</button>
        <nav className={menu ? "open" : ""} onClick={() => setMenu(false)}>
          {nav.map(([l, id]) => <a key={id} href={`#${id}`}>{l}</a>)}
        </nav>
        <a className="btn contact" href="#contact">Contact</a>
      </header>

      <div className="hero" id="home">
        <div className="intro">
          <p>Vision for life</p>
          <h1>Top Eye Surgeons in Pakistan</h1>
          {points.map(([t, text], i) => (
            <div key={t} className="point">
              <button aria-expanded={point === i} onClick={() => setPoint(i)}>{t}</button>
              <motion.p initial={false} animate={{ height: point === i ? "auto" : 0, opacity: point === i ? 1 : 0 }}>{text}</motion.p>
            </div>
          ))}
          <a className="btn solid" href="#surgeons">Find a surgeon</a>
        </div>
        <EyeHero />
      </div>

      <section id="about" className="wrap about">
        <motion.div className="panel" initial={{ opacity: 0, scale: .9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
          <div className="orb" />
          <p>{data.guide}</p>
        </motion.div>
        <div>
          {fields.map(([t, x], i) => (
            <motion.div key={t} className="field" initial={{ opacity: 0, x: 60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * .18 }}>
              <h3>{t}</h3><p>{x}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <Steps steps={data.steps} />

      <main id="surgeons" className="wrap">
        <h2>Meet the surgeons</h2>
        <div className="filter" role="group" aria-label="Filter by city">
          {cities.map(c => <button key={c} className={city === c ? "btn solid" : "btn"} aria-pressed={city === c} onClick={() => setCity(c)}>{c}</button>)}
        </div>
        <div className="grid">
          <AnimatePresence mode="popLayout">{shown.map(({ d, id }) => <Doctor key={id} d={d} />)}</AnimatePresence>
        </div>
      </main>

      <footer id="contact">
        <div className="wrap cols">
          <div><Logo /><p>{data.lead}</p></div>
          <div><h4>Explore</h4>{nav.map(([l, id]) => <a key={id} href={`#${id}`}>{l}</a>)}</div>
          <div>
            <h4>Appointments</h4>
            <p>Amanat Eye Hospital, Rawalpindi</p><a href="tel:+92518439993">+92 51 843 9993</a>
            <a href="https://amanathospital.com/contact-us/" target="_blank" rel="noreferrer">Contact page</a>
            <p>For other surgeons, use the links on their profile.</p>
          </div>
          <div><h4>Verify first</h4><p>Check each practitioner’s registration with PM&amp;DC before treatment or surgery.</p></div>
        </div>
      </footer>
    </MotionConfig>
  );
}
