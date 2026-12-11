import LossSurface from './LossSurface';
import Magnetic from './Magnetic';
import { RECOGNITION, SITE } from '@/lib/data';

export default function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <LossSurface />
      <div className="wrap hero__inner">
        <p className="hero__eyebrow rise" style={{ '--i': 0 } as React.CSSProperties}>
          <span className="dot" aria-hidden="true" /> {SITE.name} · AI &amp; ML engineer · Open to internships
        </p>
        <h1 id="hero-title" className="hero__title rise" style={{ '--i': 1 } as React.CSSProperties}>
          Engineering intelligence for <em>real&#8209;world</em> problems.
        </h1>
        <p className="hero__lede rise" style={{ '--i': 2 } as React.CSSProperties}>
          I build end-to-end ML systems: the model, the data layer around it, and the backend that turns a
          prediction into action. NLP, computer vision and risk modelling, currently studying AI at MITS Gwalior.
        </p>
        <div className="hero__cta rise" style={{ '--i': 3 } as React.CSSProperties}>
          <Magnetic>
            <a className="btn btn--primary" href="#work">
              View selected work <span aria-hidden="true">↓</span>
            </a>
          </Magnetic>
          {SITE.resume && (
            <a className="btn" href={SITE.resume} target="_blank" rel="noopener noreferrer">
              Resume
            </a>
          )}
          <a className="btn" href={`mailto:${SITE.email}`}>
            Email me
          </a>
          <span className="hero__social">
            <a href={SITE.github} target="_blank" rel="noopener noreferrer">
              GitHub<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </span>
        </div>

        <ul className="hero__proof rise" style={{ '--i': 4 } as React.CSSProperties} aria-label="Recognition">
          {RECOGNITION.map((r) => (
            <li key={r.title}>
              <span className="proof__result">{r.result}</span>
              <span className="proof__title">{r.title}</span>
            </li>
          ))}
        </ul>
      </div>
      <p className="hero__fig" aria-hidden="true">
        fig. 1 — gradient descent on a loss surface
      </p>
    </section>
  );
}
