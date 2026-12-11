import Reveal from './Reveal';

export default function About() {
  return (
    <section id="about" className="section section--ruled" aria-labelledby="about-title">
      <div className="wrap split">
        <Reveal className="split__lead">
          <p className="kicker">About</p>
          <h2 id="about-title" className="h2">
            The model is rarely the <em>whole</em> system.
          </h2>
        </Reveal>

        <Reveal className="prose" delay={80}>
          <p>
            I&rsquo;m a B.Tech AI student at MITS Gwalior. The part of machine learning I enjoy most is everything
            around the model: the threshold logic that makes a classifier trustworthy, the fusion layer that gives an
            anomaly detector clean input, the backend that turns a detection into an alert someone acts on.
          </p>
          <p>
            Most of my projects began as hackathon builds, which taught me to scope tightly, ship something that runs
            end to end, and then improve it with experiments rather than guesses. That path has taken me from OpenCV
            experiments to fine-tuning DistilBERT and to computer-vision and risk-scoring systems with real backends.
          </p>
          <p>
            I also design for the Google Developer Groups chapter at MITS-DU, so I care how technical ideas are
            communicated, which is why this site is built the way it is. I&rsquo;m looking for AI/ML and applied AI
            internships where I can build and ship intelligent systems, and I&rsquo;m actively growing into LLM and
            agentic work.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
