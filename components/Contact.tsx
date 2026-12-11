import Reveal from './Reveal';
import Magnetic from './Magnetic';
import { SITE } from '@/lib/data';

export default function Contact() {
  return (
    <section id="contact" className="section section--ruled contact" aria-labelledby="contact-title">
      <div className="wrap">
        <Reveal>
          <p className="kicker">Contact</p>
          <h2 id="contact-title" className="contact__title">
            Hiring for AI/ML? <em>Let&rsquo;s talk.</em>
          </h2>
          <p className="section__intro">
            I&rsquo;m looking for AI/ML and applied AI internships, and I&rsquo;m happy to talk about a project,
            a collaboration, or a hackathon team.
          </p>
        </Reveal>

        <Reveal className="contact__links" delay={80}>
          <Magnetic>
            <a className="btn btn--primary btn--lg" href={`mailto:${SITE.email}`}>
              {SITE.email}
            </a>
          </Magnetic>
          <a className="btn btn--lg" href={SITE.github} target="_blank" rel="noopener noreferrer">
            GitHub<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a className="btn btn--lg" href={SITE.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn<span className="sr-only"> (opens in a new tab)</span>
          </a>
          {SITE.resume && (
            <a className="btn btn--lg" href={SITE.resume} target="_blank" rel="noopener noreferrer">
              Resume
            </a>
          )}
        </Reveal>
      </div>
    </section>
  );
}
