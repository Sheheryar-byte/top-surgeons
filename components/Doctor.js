function Bio({ d }) {
  const link = d.links.find((l) => l.label.startsWith("best eye"));
  if (!link) return <p>{d.bio}</p>;
  const [a, b] = d.bio.split(link.label);
  return (
    <p>
      {a}
      <a href={link.url} target="_blank" rel="noopener noreferrer">
        {link.label}
      </a>
      {b}
    </p>
  );
}

export default function Doctor({ d, slug }) {
  const phone = d.sections
    .find((s) => s.title === "Appointment Information")
    ?.items.join(" ")
    .match(/\+?\d[\d -]{8,}/)?.[0];
  const cityTokens = `|${(d.filter || []).join("|")}|`;

  return (
    <article id={slug} className="doctor" data-cities={cityTokens}>
      <h3>{d.name}</h3>
      {d.title && <p className="role">{d.title}</p>}
      {d.cities && <p>Operating cities: {d.cities}</p>}
      <Bio d={d} />
      <div className="actions">
        {d.links
          .filter((l) => !l.label.startsWith("best eye"))
          .map((l) => (
            <a
              key={l.url + l.label}
              className="btn"
              href={l.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {l.label}
            </a>
          ))}
        {phone && (
          <a className="btn" href={`tel:${phone.replace(/[ -]/g, "")}`}>
            Call now
          </a>
        )}
      </div>
      <details className="profile-details" open>
        <summary className="btn solid">
          <span className="label-open">View full profile</span>
          <span className="label-close">Hide full profile</span>
        </summary>
        <div className="details">
          {d.sections.map((s) => (
            <section key={s.title} className={s.rows ? "wide" : ""}>
              <h4>{s.title}</h4>
              {s.rows ? (
                <table>
                  <tbody>
                    {s.rows.map(([a, b]) => (
                      <tr key={a}>
                        <th scope="row">{a}</th>
                        <td>{b}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <ul>
                  {s.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </details>
    </article>
  );
}
