import { make, makes } from '../content/site';
import { useReveal } from '../lib/useReveal';

/** What the studio makes: six processes, each shown on a swatch of its own material. */
export default function Make() {
  const head = useReveal<HTMLDivElement>();
  const list = useReveal<HTMLUListElement>();
  return (
    <section className="make" id="make">
      <div className="make-head reveal" ref={head}>
        <h2 className="poster">{make.heading}</h2>
        <p className="lead">{make.lead}</p>
      </div>
      <ul className="make-grid reveal" ref={list}>
        {makes.map((m) => (
          <li key={m.id}>
            <span className="swatch" data-m={m.id} aria-hidden="true" />
            <h3>{m.name}</h3>
            <p>{m.text}</p>
            <ul>{m.points.map((x) => <li key={x}>{x}</li>)}</ul>
          </li>
        ))}
      </ul>
      <p className="make-note">{make.note}</p>
    </section>
  );
}
