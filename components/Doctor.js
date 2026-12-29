"use client";
import { useState } from "react";
import { motion } from "framer-motion";

function glow(e) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
}

function Bio({ d }) {
  const link = d.links.find(l => l.label.startsWith("best eye"));
  if (!link) return <p>{d.bio}</p>;
  const [a, b] = d.bio.split(link.label);
  return <p>{a}<a href={link.url} target="_blank" rel="noreferrer">{link.label}</a>{b}</p>;
}

export default function Doctor({ d }) {
  const [open, setOpen] = useState(false);
  const phone = d.sections.find(s => s.title === "Appointment Information")?.items.join(" ").match(/\+?\d[\d -]{8,}/)?.[0];
  return (
    <motion.article layout="position" className={open ? "doctor open" : "doctor"} onPointerMove={glow}
      initial={{ opacity: 0, rotateX: 18, y: 40 }} whileInView={{ opacity: 1, rotateX: 0, y: 0 }} viewport={{ once: true, amount: .1 }} transition={{ duration: .8 }}>
      <h3>{d.name}</h3>
      {d.title && <p className="role">{d.title}</p>}
      {d.cities && <p>Operating cities: {d.cities}</p>}
      <Bio d={d} />
      <div className="actions">
        {d.links.filter(l => !l.label.startsWith("best eye")).map(l => <a key={l.url + l.label} className="btn" href={l.url} target="_blank" rel="noreferrer">{l.label}</a>)}
        {phone && <a className="btn" href={`tel:${phone.replace(/[ -]/g, "")}`}>Call now</a>}
      </div>
      <button className="btn solid" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Close full profile" : "View full profile"}</button>
      <motion.div className="details" initial={false} animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }} inert={!open}>
        {d.sections.map(s => (
          <section key={s.title} className={s.rows ? "wide" : ""}>
            <h4>{s.title}</h4>
            {s.rows
              ? <table><tbody>{s.rows.map(([a, b]) => <tr key={a}><th scope="row">{a}</th><td>{b}</td></tr>)}</tbody></table>
              : <ul>{s.items.map(i => <li key={i}>{i}</li>)}</ul>}
          </section>
        ))}
      </motion.div>
    </motion.article>
  );
}
