import { useState } from 'react';
import { faqGroups, help } from '../content/faq';
import { useReveal } from '../lib/useReveal';
import { Silk, Traces } from './board';

/** The help section: the questions people ask, grouped, one open at a time. */
export default function Faq() {
  const head = useReveal<HTMLDivElement>();
  const [open, setOpen] = useState<string | null>(faqGroups[0].items[0].q);

  return (
    <section className="faq board" id="help">
      <Traces seed={29} fill={0.4} />
      <div className="faq-head reveal" ref={head}>
        <Silk mark="TP1">Help</Silk>
        <h2 className="poster">{help.heading}</h2>
        <p className="lead">{help.lead}</p>
      </div>

      <div className="faq-groups">
        {faqGroups.map((g, gi) => (
          <div className="faq-group" key={g.title}>
            <h3>{g.title}</h3>
            <ul>
              {g.items.map((f, i) => {
                const on = open === f.q;
                const id = `faq-${gi}-${i}`;
                return (
                  <li key={f.q} className={on ? 'is-open' : ''}>
                    <h4>
                      <button type="button" aria-expanded={on} aria-controls={id} onClick={() => setOpen(on ? null : f.q)}>
                        <i className="led" aria-hidden="true" />
                        <span>{f.q}</span>
                        <b className="sign" aria-hidden="true" />
                      </button>
                    </h4>
                    <div className="faq-body" id={id} role="region" aria-label={f.q}>
                      <p>{f.a}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      <button type="button" className="btn faq-ask" onClick={() => window.dispatchEvent(new Event('pjn:open-chat'))}>
        {help.askButton}
      </button>
    </section>
  );
}
