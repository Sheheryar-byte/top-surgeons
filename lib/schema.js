import {
  CANONICAL_PATH,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  getDoctorSlug,
  getSiteUrl,
} from "./site";

function findSection(doctor, pattern) {
  return doctor.sections.find((s) =>
    pattern instanceof RegExp ? pattern.test(s.title) : s.title === pattern
  );
}

export function buildJsonLd(data) {
  const siteUrl = getSiteUrl();
  const pageUrl = CANONICAL_PATH === "/" ? `${siteUrl}/` : `${siteUrl}${CANONICAL_PATH}`;

  const physicians = data.doctors.map((d, index) => {
    const slug = getDoctorSlug(d.name, index, data.doctors);
    const specs = findSection(d, /^Areas? of Specialisation$/i)?.items || [];
    const creds = findSection(d, /^Qualifications (and|&) Credentials$/i)?.items || [];
    const hospitals = findSection(d, /^Hospital Affiliations?$/i)?.items || [];
    const locations =
      findSection(d, /^Consultation Address$/i)?.items ||
      findSection(d, /^Consultation Locations?$/i)?.items ||
      [];
    const phone = findSection(d, /^Appointment Information$/i)
      ?.items?.join(" ")
      .match(/\+?\d[\d -]{8,}/)?.[0]
      ?.trim();

    const cities =
      d.filter?.length > 0
        ? d.filter
        : d.cities
          ? d.cities
              .split(/[;,]/)
              .map((c) => c.trim())
              .filter(Boolean)
          : [];

    return {
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Physician",
        "@id": `${pageUrl}#${slug}`,
        url: `${pageUrl}#${slug}`,
        name: d.name,
        ...(d.title ? { jobTitle: d.title } : {}),
        description: d.bio,
        medicalSpecialty: "Ophthalmology",
        ...(specs.length ? { knowsAbout: specs } : {}),
        ...(creds.length
          ? {
              hasCredential: creds.map((credential) => ({
                "@type": "EducationalOccupationalCredential",
                name: credential,
              })),
            }
          : {}),
        ...(cities.length
          ? {
              areaServed: cities.map((city) => ({
                "@type": "City",
                name: city,
                containedInPlace: { "@type": "Country", name: "Pakistan" },
              })),
            }
          : {}),
        ...(hospitals.length
          ? {
              worksFor: hospitals.map((hospital) => ({
                "@type": "Hospital",
                name: hospital.replace(/\.$/, ""),
              })),
            }
          : {}),
        ...(locations.length
          ? {
              address: {
                "@type": "PostalAddress",
                streetAddress: locations.join(" | "),
                addressCountry: "PK",
              },
            }
          : {}),
        ...(phone ? { telephone: phone } : {}),
        ...(d.links?.length ? { sameAs: d.links.map((l) => l.url) } : {}),
      },
    };
  });

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: `${siteUrl}/`,
        name: SITE_NAME,
        inLanguage: "en-PK",
      },
      {
        "@type": "MedicalWebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: SITE_TITLE,
        description: SITE_DESCRIPTION,
        inLanguage: "en-PK",
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@type": "MedicalSpecialty", name: "Ophthalmology" },
        mainEntity: {
          "@type": "ItemList",
          name: "Top Eye Surgeons in Pakistan",
          numberOfItems: physicians.length,
          itemListElement: physicians,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement:
          CANONICAL_PATH === "/"
            ? [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Top Eye Surgeons in Pakistan",
                  item: pageUrl,
                },
              ]
            : [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Home",
                  item: `${siteUrl}/`,
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Best Eye Surgeons in Pakistan",
                  item: pageUrl,
                },
              ],
      },
      {
        "@type": "HowTo",
        "@id": `${pageUrl}#how-to-choose`,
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
