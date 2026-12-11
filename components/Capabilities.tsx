import Reveal from './Reveal';
import { CAPABILITIES, EXPLORING } from '@/lib/data';

export default function Capabilities() {
  return (
    <section id="capabilities" className="section section--ruled" aria-labelledby="cap-title">
      <div className="wrap">
        <Reveal className="section__head">
          <p className="kicker">Capabilities</p>
          <h2 id="cap-title" className="h2">
            What I <em>work</em> with.
          </h2>
          <p className="section__intro">
            Tools and methods I have used in projects and hackathon builds. What I&rsquo;m still learning is listed
            separately below.
          </p>
        </Reveal>

        <dl className="caps">
          {CAPABILITIES.map((g, i) => (
            <Reveal key={g.label} className="caps__row" delay={Math.min(i * 40, 240)}>
              <dt>{g.label}</dt>
              <dd>
                <ul>
                  {g.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </dd>
            </Reveal>
          ))}
        </dl>

        <Reveal className="exploring">
          <p className="kicker">Currently exploring</p>
          <p className="exploring__note">Learning in progress. Not claimed as professional experience yet.</p>
          <ul>
            {EXPLORING.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
