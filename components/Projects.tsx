'use client';

import { useState } from 'react';
import Image from 'next/image';
import Plate from './ProjectPlates';
import Reveal from './Reveal';
import { PROJECTS, type Project } from '@/lib/data';

function Workflow({ steps }: { steps: string[] }) {
  return (
    <ol className="flow" aria-label="Simplified pipeline">
      {steps.map((s, i) => (
        <li key={s}>
          <span className="flow__n" aria-hidden="true">
            {String(i + 1).padStart(2, '0')}
          </span>
          {s}
        </li>
      ))}
    </ol>
  );
}

function ProjectRow({ p, index }: { p: Project; index: number }) {
  const [open, setOpen] = useState(false);
  const panelId = `case-${p.slug}`;

  return (
    <Reveal as="article" className={`project ${index % 2 ? 'project--flip' : ''}`}>
      <div className="project__media">
        {p.image ? (
          <Image src={p.image} alt={`${p.title} concept visual`} fill sizes="(min-width: 900px) 50vw, 100vw" className="project__img" />
        ) : (
          <Plate id={p.plate} label={`Concept illustration for ${p.title}`} />
        )}
        <span className="project__num" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <div className="project__body">
        <p className="kicker">{p.kicker}</p>
        <h3 className="project__title">{p.title}</h3>
        {p.badge && <p className="project__badge">{p.badge}</p>}
        <p className="project__summary">{p.summary}</p>

        <ul className="tags" aria-label="Technology stack">
          {p.stack.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>

        <div className="project__actions">
          <button
            type="button"
            className="link-btn"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? 'Hide case study' : 'Read case study'}
            <span aria-hidden="true" className={`chev ${open ? 'chev--up' : ''}`}>
              ＋
            </span>
          </button>
          {p.repo && (
            <a className="link-btn" href={p.repo} target="_blank" rel="noopener noreferrer">
              Source<span className="sr-only"> for {p.title} (opens in a new tab)</span> ↗
            </a>
          )}
          {p.demo && (
            <a className="link-btn" href={p.demo} target="_blank" rel="noopener noreferrer">
              Live demo<span className="sr-only"> of {p.title} (opens in a new tab)</span> ↗
            </a>
          )}
        </div>

        <div id={panelId} role="region" aria-label={`${p.title} case study`} className={`case ${open ? 'case--open' : ''}`} inert={!open}>
          <div className="case__inner">
            <dl className="case__grid">
              <div>
                <dt>Problem</dt>
                <dd>{p.problem}</dd>
              </div>
              <div>
                <dt>Approach</dt>
                <dd>{p.approach}</dd>
              </div>
              <div>
                <dt>Key features</dt>
                <dd>
                  <ul>
                    {p.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </dd>
              </div>
              <div>
                <dt>Engineering highlights</dt>
                <dd>
                  <ul>
                    {p.highlights.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
            <Workflow steps={p.workflow} />
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export default function Projects() {
  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="wrap">
        <Reveal className="section__head">
          <p className="kicker">Selected work</p>
          <h2 id="work-title" className="h2">
            Systems, not just <em>models</em>.
          </h2>
          <p className="section__intro">
            Each project pairs a model with the data and backend work around it. Open a case study for the problem,
            the approach and the pipeline.
          </p>
        </Reveal>
        <div className="projects">
          {PROJECTS.map((p, i) => (
            <ProjectRow key={p.slug} p={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
