import LandingPage from "../components/LandingPage";
import data from "../data/content.json";

function buildJsonLd() {
  const physicians = data.doctors.map((d, index) => {
    const specs = d.sections.find(s => s.title === "Area of Specialisation")?.items || [];
    const creds = d.sections.find(s => s.title === "Qualifications and Credentials")?.items || [];
    const phone = d.sections
      .find(s => s.title === "Appointment Information")
      ?.items?.join(" ")
      .match(/\+?\d[\d -]{8,}/)?.[0];

    return {
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Physician",
        name: d.name,
        ...(d.title ? { jobTitle: d.title } : {}),
        description: d.bio,
        medicalSpecialty: "Ophthalmology",
        ...(specs.length ? { knowsAbout: specs } : {}),
        ...(creds.length ? { hasCredential: creds } : {}),
        ...(d.cities ? { areaServed: d.cities } : {}),
        ...(phone ? { telephone: phone } : {}),
        ...(d.links?.length ? { sameAs: d.links.map(l => l.url) } : {}),
      },
    };
  });

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        name: "Top 10 Eye Surgeons in Pakistan | Best Eye Consultants-Eye Care",
        description: "Best PMDC-registered consultant ophthalmologists in Islamabad, Lahore, Karachi, Rawalpindi, and Peshawar for LASIK, cataract, retina, eyelid care.",
        about: { "@type": "MedicalSpecialty", name: "Ophthalmology" },
        mainEntity: {
          "@type": "ItemList",
          name: "Top Eye Surgeons in Pakistan",
          numberOfItems: physicians.length,
          itemListElement: physicians,
        },
      },
      {
        "@type": "HowTo",
        name: "How to Choose a Qualified Eye Doctor in Pakistan",
        step: data.steps.map(([name, text], index) => ({
          "@type": "HowToStep",
          position: index + 1,
          name,
          text,
        })),
      },
    ],
  };
}

export default function Page() {
  const jsonLd = buildJsonLd();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LandingPage data={data} />
    </>
  );
}
