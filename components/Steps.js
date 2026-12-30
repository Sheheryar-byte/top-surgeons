export default function Steps({ steps }) {
  return (
    <section id="choose" className="choose" aria-labelledby="choose-heading">
      <h2 id="choose-heading">How to Choose a Qualified Eye Doctor in Pakistan</h2>
      <div className="steps-track">
        <span className="beam" aria-hidden="true" />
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
  );
}
