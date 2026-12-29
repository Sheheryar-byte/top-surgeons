import HeaderClient from "./HeaderClient";
import EyeHero from "./EyeHero";
import Steps from "./Steps";
import Doctor from "./Doctor";
import SurgeonsFilter from "./SurgeonsFilter";
import { buildJsonLd } from "../lib/schema";
import { getDoctorSlug } from "../lib/site";

const cities = ["All", "Rawalpindi", "Islamabad", "Lahore", "Karachi", "Peshawar"];
const nav = [
  ["Home", "home"],
  ["About", "about"],
  ["How to choose", "choose"],
  ["Surgeons", "surgeons"],
];
const fields = [
  [
    "Cataract and refractive",
    "Cataract surgery and LASIK or SMILE laser vision correction.",
  ],
  ["Vitreoretinal", "Surgery for retinal conditions."],
  ["Paediatric and oculoplastic", "Children’s eye care and eyelid surgery."],
];

export default function DirectoryPage({ data }) {
  const jsonLd = buildJsonLd(data);
  const points = [
    ["Specialist care for your eyes", data.lead],
    ["A city-by-city guide", data.guide],
    ["Disclaimer", data.disclaimer],
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HeaderClient nav={nav} />

      <main>
        <section className="hero" id="home" aria-labelledby="hero-heading">
          <div className="intro">
            <p>Vision for life</p>
            <h1 id="hero-heading">Top Eye Surgeons in Pakistan</h1>
            {points.map(([title, text], i) => (
              <details key={title} className="point" open={i === 0}>
                <summary>{title}</summary>
                <p>{text}</p>
              </details>
            ))}
            <a className="btn solid" href="#surgeons">
              Find a surgeon
            </a>
          </div>
          <EyeHero doctorCount={data.doctors.length} />
        </section>

        <section id="about" className="wrap about" aria-labelledby="about-heading">
          <h2 id="about-heading" className="sr-only">
            Ophthalmology Specialties in Pakistan
          </h2>
          <div className="panel">
            <div className="orb" aria-hidden="true" />
            <p>{data.guide}</p>
          </div>
          <div>
            {fields.map(([title, description]) => (
              <div key={title} className="field">
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            ))}
          </div>
        </section>

        <Steps steps={data.steps} />

        <section id="surgeons" className="wrap" aria-labelledby="surgeons-heading">
          <h2 id="surgeons-heading">Meet the surgeons</h2>
          <SurgeonsFilter cities={cities}>
            {data.doctors.map((d, index) => {
              const slug = getDoctorSlug(d.name, index, data.doctors);
              return <Doctor key={slug} d={d} slug={slug} />;
            })}
          </SurgeonsFilter>
        </section>
      </main>

      <footer id="contact">
        <div className="wrap cols">
          <div>
            <a className="logo" href="#home">
              <i aria-hidden="true" />
              Eye Surgeons Pakistan
            </a>
            <p>{data.lead}</p>
          </div>
          <nav aria-label="Footer navigation">
            <h2>Explore</h2>
            {nav.map(([label, id]) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
          </nav>
          <div>
            <h2>Appointments</h2>
            <p>Amanat Eye Hospital, Rawalpindi</p>
            <a href="tel:+92518439993">+92 51 843 9993</a>
            <a
              href="https://amanathospital.com/contact-us/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Contact page
            </a>
            <p>For other surgeons, use the links on their profile.</p>
          </div>
          <div>
            <h2>Verify first</h2>
            <p>
              Check each practitioner’s registration with PM&amp;DC before
              treatment or surgery.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
