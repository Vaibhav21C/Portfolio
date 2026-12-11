import Reveal from './Reveal';
import { RECOGNITION, TIMELINE } from '@/lib/data';

export default function Experience() {
  return (
    <section id="experience" className="section section--ruled" aria-labelledby="exp-title">
      <div className="wrap">
        <Reveal className="section__head">
          <p className="kicker">Experience &amp; recognition</p>
          <h2 id="exp-title" className="h2">
            Where I&rsquo;ve <em>been</em> building.
          </h2>
        </Reveal>

        <div className="exp">
          <ol className="timeline" aria-label="Timeline">
            {TIMELINE.map((t, i) => (
              <Reveal as="li" key={t.role} className="timeline__item" delay={i * 70}>
                <p className="timeline__when">{t.when}</p>
                <h3 className="timeline__role">{t.role}</h3>
                <p className="timeline__org">{t.org}</p>
                <p className="timeline__body">{t.body}</p>
              </Reveal>
            ))}
          </ol>

          <Reveal className="recog" delay={100}>
            <h3 className="kicker">Hackathon recognition</h3>
            <ul>
              {RECOGNITION.map((r) => (
                <li key={r.title}>
                  <p className="recog__result">{r.result}</p>
                  <p className="recog__title">{r.title}</p>
                  {r.note && <p className="recog__note">{r.note}</p>}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
