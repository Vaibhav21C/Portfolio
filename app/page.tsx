'use client';

import React, { useEffect } from 'react';
import Head from 'next/head';

export default function Portfolio() {
  useEffect(() => {
    // ── PARTICLES ──
    const container = document.getElementById('particles');
    if (container) {
      container.innerHTML = ''; // Clear in case of React Strict Mode re-renders
      for (let i = 0; i < 30; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        p.style.cssText = `
          left: ${Math.random() * 100}%;
          --dur: ${6 + Math.random() * 10}s;
          --delay: ${Math.random() * 10}s;
          width: ${1 + Math.random() * 2}px;
          height: ${1 + Math.random() * 2}px;
        `;
        container.appendChild(p);
      }
    }

    // ── CURSOR ──
    const cursor = document.getElementById('cursor');
    const ring = document.getElementById('cursorRing');
    let mx = -100, my = -100;
    let rx = -100, ry = -100;
    let reqId: number;

    const onMouseMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (cursor) cursor.style.transform = `translate(${mx - 4}px, ${my - 4}px)`;
    };

    const animRing = () => {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      if (ring) ring.style.transform = `translate(${rx - 18}px, ${ry - 18}px)`;
      reqId = requestAnimationFrame(animRing);
    };

    document.addEventListener('mousemove', onMouseMove);
    animRing();

    // ── NAV SCROLL ──
    const nav = document.getElementById('navbar');
    const onScroll = () => {
      if (nav) {
        if (window.scrollY > 50) nav.classList.add('scrolled');
        else nav.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', onScroll);

    // ── LOADER ──
    const letters = document.querySelectorAll('#loaderLetters span');
    const sub = document.getElementById('loaderSub');
    const loader = document.getElementById('loader');

    letters.forEach((l, i) => {
      setTimeout(() => {
        const el = l as HTMLElement;
        el.style.transition = 'opacity 0.4s, transform 0.4s';
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }, i * 80);
    });

    setTimeout(() => {
      if (sub) {
        sub.style.transition = 'opacity 0.6s';
        sub.style.opacity = '1';
      }
    }, 800);

    setTimeout(() => {
      if (loader) {
        loader.style.transition = 'opacity 0.7s, transform 0.7s';
        loader.style.opacity = '0';
        loader.style.transform = 'scale(1.04)';
        setTimeout(() => { loader.style.display = 'none'; }, 700);
      }
    }, 2100);

    // ── HERO ENTRANCE ──
    const items = [
      { id: 'heroTag', delay: 2300 },
      { id: 'heroGreeting', delay: 2450 },
      { id: 'heroTitle', delay: 2550 },
      { id: 'heroSub', delay: 2750 },
      { id: 'heroBtns', delay: 2900 },
      { id: 'heroBadges', delay: 3050 },
      { id: 'scrollTicker', delay: 3200 },
    ];

    items.forEach(({ id, delay }) => {
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
        }
      }, delay);
    });

    // ── SCROLL REVEAL ──
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

    // Cleanup on unmount
    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(reqId);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <Head>
        <title>Vaibhav Chourey — AI & ML Engineer</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>

      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&family=Syne:wght@400;700;800&display=swap');

        :root {
          --bg: #0a0a0f;
          --bg2: #10101a;
          --surface: #14141f;
          --accent: #7c6aff;
          --accent2: #a78bfa;
          --accent3: #38bdf8;
          --text: #f0eeff;
          --muted: #6b6880;
          --border: rgba(124,106,255,0.15);
          --font-display: 'Syne', sans-serif;
          --font-body: 'Space Grotesk', sans-serif;
          --font-mono: 'Space Mono', monospace;
        }

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }

        body {
          background: var(--bg);
          color: var(--text);
          font-family: var(--font-body);
          font-size: 16px;
          line-height: 1.6;
          overflow-x: hidden;
        }

        /* ─── LOADER ─── */
        #loader {
          position: fixed;
          inset: 0;
          background: var(--bg);
          z-index: 9999;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 32px;
        }
        .loader-letters { display: flex; gap: 4px; }
        .loader-letters span {
          font-family: var(--font-mono);
          font-size: clamp(1.6rem, 4vw, 2.6rem);
          font-weight: 700;
          color: var(--accent);
          opacity: 0;
          transform: translateY(30px);
          display: inline-block;
        }
        .loader-sub {
          font-family: var(--font-mono);
          font-size: 0.72rem;
          color: var(--muted);
          letter-spacing: 0.15em;
          opacity: 0;
        }
        .loader-bar { width: 200px; height: 1px; background: var(--border); position: relative; overflow: hidden; }
        .loader-bar::after {
          content: '';
          position: absolute;
          left: -100%; top: 0;
          width: 100%; height: 100%;
          background: linear-gradient(90deg, transparent, var(--accent), transparent);
          animation: scan 1.5s ease forwards;
        }
        @keyframes scan { 0% { left: -100%; } 100% { left: 200%; } }

        /* ─── NAV ─── */
        nav {
          position: fixed; top: 0; left: 0; right: 0; z-index: 100;
          padding: 20px 40px;
          display: flex; align-items: center; justify-content: space-between;
          background: transparent;
          transition: background 0.4s, backdrop-filter 0.4s;
        }
        nav.scrolled {
          background: rgba(10,10,15,0.88);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid var(--border);
        }
        .nav-logo {
          font-family: var(--font-mono);
          font-size: 0.85rem; font-weight: 700;
          color: var(--accent); letter-spacing: 0.1em; text-decoration: none;
        }
        .nav-links { display: flex; gap: 32px; list-style: none; }
        .nav-links a {
          font-family: var(--font-mono); font-size: 0.72rem;
          letter-spacing: 0.12em; color: var(--muted);
          text-decoration: none; transition: color 0.2s; text-transform: uppercase;
        }
        .nav-links a:hover { color: var(--text); }

        /* ─── HERO ─── */
        #hero {
          min-height: 100vh;
          display: flex; flex-direction: column;
          align-items: center; justify-content: center;
          position: relative; padding: 0 24px;
          text-align: center; overflow: hidden;
        }
        .hero-grid {
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(124,106,255,0.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(124,106,255,0.06) 1px, transparent 1px);
          background-size: 60px 60px;
          mask-image: radial-gradient(ellipse 70% 70% at 50% 50%, black 40%, transparent 80%);
          -webkit-mask-image: radial-gradient(ellipse 70% 70% at 50% 50%, black 40%, transparent 80%);
        }
        .hero-glow {
          position: absolute;
          width: 600px; height: 600px; border-radius: 50%;
          background: radial-gradient(circle, rgba(124,106,255,0.12) 0%, transparent 70%);
          top: 50%; left: 50%; transform: translate(-50%, -50%);
          pointer-events: none;
        }
        .hero-tag {
          font-family: var(--font-mono); font-size: 0.72rem;
          letter-spacing: 0.2em; color: var(--accent);
          text-transform: uppercase; margin-bottom: 24px;
          opacity: 0; transform: translateY(10px);
        }
        .hero-greeting {
          font-family: var(--font-body); font-size: clamp(1rem, 2vw, 1.1rem);
          font-weight: 400; color: var(--muted); margin-bottom: 12px; opacity: 0;
        }
        .hero-title {
          font-family: var(--font-display);
          font-size: clamp(3rem, 8vw, 7rem);
          font-weight: 800; line-height: 1.0;
          letter-spacing: -0.02em; margin-bottom: 8px;
          opacity: 0; transform: translateY(20px);
        }
        .hero-title .line-accent {
          -webkit-text-stroke: 2px var(--accent);
          color: transparent;
        }
        .hero-subtitle {
          font-family: var(--font-display);
          font-size: clamp(1.05rem, 2.2vw, 1.35rem);
          font-weight: 400; color: var(--muted);
          max-width: 640px; margin: 20px auto 40px;
          opacity: 0; transform: translateY(10px);
        }
        .hero-subtitle em { color: var(--accent2); font-style: normal; }
        .hero-btns {
          display: flex; gap: 16px; flex-wrap: wrap;
          justify-content: center; opacity: 0; transform: translateY(10px);
        }
        .btn-primary {
          background: var(--accent); color: #fff;
          padding: 14px 28px; border: none; border-radius: 4px;
          font-family: var(--font-mono); font-size: 0.78rem;
          letter-spacing: 0.1em; text-transform: uppercase;
          text-decoration: none; cursor: pointer;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 30px rgba(124,106,255,0.4); }
        .btn-outline {
          background: transparent; color: var(--text);
          padding: 14px 28px; border: 1px solid var(--border); border-radius: 4px;
          font-family: var(--font-mono); font-size: 0.78rem;
          letter-spacing: 0.1em; text-transform: uppercase;
          text-decoration: none; cursor: pointer;
          transition: border-color 0.2s, background 0.2s;
        }
        .btn-outline:hover { border-color: var(--accent); background: rgba(124,106,255,0.08); }

        /* Achievements badge strip */
        .hero-badges {
          display: flex; gap: 10px; flex-wrap: wrap;
          justify-content: center; margin-top: 32px;
          opacity: 0; transform: translateY(10px);
        }
        .badge {
          font-family: var(--font-mono); font-size: 0.65rem;
          letter-spacing: 0.1em; text-transform: uppercase;
          background: rgba(56,189,248,0.08);
          border: 1px solid rgba(56,189,248,0.25);
          color: var(--accent3);
          padding: 6px 14px; border-radius: 20px;
        }
        .badge.gold {
          background: rgba(251,191,36,0.08);
          border-color: rgba(251,191,36,0.3);
          color: #fbbf24;
        }

        .scroll-ticker {
          position: absolute; bottom: 32px; left: 0;
          display: flex; align-items: center; gap: 12px;
          overflow: hidden; white-space: nowrap; opacity: 0;
          width: 100%;
          transform: translateY(20px);
        }
        .ticker-inner {
          font-family: var(--font-mono); font-size: 0.65rem;
          letter-spacing: 0.2em; color: var(--muted);
          text-transform: uppercase;
          animation: tickerMove 14s linear infinite;
          display: flex; gap: 40px;
        }
        @keyframes tickerMove { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }

        /* ─── SECTIONS SHARED ─── */
        section {
          padding: 120px 32px;
          max-width: 1100px;
          margin: 0 auto;
        }
        .section-eyebrow {
          font-family: var(--font-mono); font-size: 0.68rem;
          letter-spacing: 0.22em; color: var(--accent);
          text-transform: uppercase; margin-bottom: 16px;
        }
        .section-heading {
          font-family: var(--font-display);
          font-size: clamp(2rem, 4.5vw, 3.5rem);
          font-weight: 800; line-height: 1.1;
          letter-spacing: -0.02em; margin-bottom: 20px;
        }
        .section-heading span { color: var(--accent2); }

        /* ─── ABOUT ─── */
        #about .about-grid {
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 64px; align-items: start; margin-top: 56px;
        }
        .about-text p {
          color: rgba(240,238,255,0.75); margin-bottom: 20px;
          font-size: 1.02rem; line-height: 1.78;
        }
        .about-text p strong { color: var(--text); font-weight: 600; }
        .about-stats { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
        .stat-card {
          background: var(--surface); border: 1px solid var(--border);
          border-radius: 8px; padding: 24px;
          transition: border-color 0.3s;
        }
        .stat-card:hover { border-color: var(--accent); }
        .stat-num {
          font-family: var(--font-display); font-size: 2.4rem;
          font-weight: 800; color: var(--accent); line-height: 1; margin-bottom: 6px;
        }
        .stat-label { font-size: 0.82rem; color: var(--muted); line-height: 1.4; }

        /* ─── STACK ─── */
        #stack { background: var(--bg2); max-width: 100%; padding: 80px 0; }
        #stack .inner { max-width: 1100px; margin: 0 auto; padding: 0 32px; }
        .stack-header { margin-bottom: 56px; }
        .skills-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 20px; }
        .skill-group {
          background: var(--bg); border: 1px solid var(--border);
          border-radius: 8px; padding: 28px;
          transition: border-color 0.3s, transform 0.3s;
        }
        .skill-group:hover { border-color: var(--accent); transform: translateY(-4px); }
        .skill-group-title {
          font-family: var(--font-mono); font-size: 0.7rem;
          letter-spacing: 0.15em; color: var(--accent);
          text-transform: uppercase; margin-bottom: 16px;
          display: flex; align-items: center; gap: 8px;
        }
        .skill-group-title::before { content: ''; width: 20px; height: 1px; background: var(--accent); }
        .skill-tags { display: flex; flex-wrap: wrap; gap: 8px; }
        .skill-tag {
          font-family: var(--font-mono); font-size: 0.72rem;
          background: rgba(124,106,255,0.1); border: 1px solid rgba(124,106,255,0.2);
          color: var(--accent2); padding: 5px 12px; border-radius: 3px;
          transition: background 0.2s;
        }
        .skill-tag:hover { background: rgba(124,106,255,0.2); }

        /* ─── PROJECTS ─── */
        .projects-grid {
          display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 24px; margin-top: 56px;
        }
        .project-card {
          background: var(--surface); border: 1px solid var(--border);
          border-radius: 10px; overflow: hidden;
          transition: transform 0.3s, border-color 0.3s, box-shadow 0.3s;
        }
        .project-card:hover { transform: translateY(-6px); border-color: var(--accent); box-shadow: 0 20px 60px rgba(124,106,255,0.12); }
        .project-visual {
          height: 170px;
          display: flex; align-items: center; justify-content: center;
          position: relative; overflow: hidden;
        }
        .project-visual::before {
          content: '';
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(124,106,255,0.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(124,106,255,0.08) 1px, transparent 1px);
          background-size: 24px 24px;
        }
        .project-visual .icon {
          position: relative; z-index: 1; font-size: 3rem;
          filter: drop-shadow(0 0 20px rgba(124,106,255,0.4));
        }
        .project-body { padding: 24px; }
        .project-meta {
          font-family: var(--font-mono); font-size: 0.65rem;
          letter-spacing: 0.15em; color: var(--accent);
          text-transform: uppercase; margin-bottom: 10px;
        }
        .project-title {
          font-family: var(--font-display); font-size: 1.2rem;
          font-weight: 700; margin-bottom: 10px; color: var(--text);
        }
        .project-desc { font-size: 0.88rem; color: var(--muted); line-height: 1.65; margin-bottom: 20px; }
        .project-chips { display: flex; flex-wrap: wrap; gap: 6px; }
        .chip {
          font-family: var(--font-mono); font-size: 0.65rem;
          color: var(--accent3); background: rgba(56,189,248,0.08);
          border: 1px solid rgba(56,189,248,0.2);
          padding: 3px 10px; border-radius: 20px;
        }

        /* ─── TIMELINE ─── */
        .timeline { position: relative; margin-top: 56px; }
        .timeline::before {
          content: ''; position: absolute;
          left: 0; top: 8px; bottom: 0;
          width: 1px;
          background: linear-gradient(to bottom, var(--accent), transparent);
        }
        .timeline-item { padding-left: 36px; padding-bottom: 52px; position: relative; }
        .timeline-item::before {
          content: ''; position: absolute; left: -4px; top: 6px;
          width: 9px; height: 9px; border-radius: 50%;
          background: var(--accent); box-shadow: 0 0 12px var(--accent);
        }
        .timeline-date {
          font-family: var(--font-mono); font-size: 0.68rem;
          letter-spacing: 0.12em; color: var(--accent);
          text-transform: uppercase; margin-bottom: 8px;
        }
        .timeline-role { font-family: var(--font-display); font-size: 1.3rem; font-weight: 700; margin-bottom: 4px; }
        .timeline-company { font-size: 0.9rem; color: var(--accent2); margin-bottom: 12px; font-weight: 500; }
        .timeline-desc { font-size: 0.92rem; color: rgba(240,238,255,0.65); line-height: 1.7; max-width: 640px; }

        /* ─── ACHIEVEMENTS ─── */
        #achievements { background: var(--bg2); max-width: 100%; padding: 80px 0; }
        #achievements .inner { max-width: 1100px; margin: 0 auto; padding: 0 32px; }
        .ach-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 20px; margin-top: 48px; }
        .ach-card {
          background: var(--bg); border: 1px solid var(--border);
          border-radius: 10px; padding: 32px 28px;
          display: flex; gap: 20px; align-items: flex-start;
          transition: border-color 0.3s, transform 0.3s;
        }
        .ach-card:hover { border-color: var(--accent); transform: translateY(-4px); }
        .ach-icon { font-size: 2rem; flex-shrink: 0; }
        .ach-title { font-family: var(--font-display); font-size: 1.05rem; font-weight: 700; margin-bottom: 6px; }
        .ach-sub { font-size: 0.82rem; color: var(--muted); line-height: 1.5; }

        /* ─── CONTACT ─── */
        #contact { max-width: 100%; padding: 120px 32px; text-align: center; }
        .contact-inner { max-width: 800px; margin: 0 auto; }
        .contact-big {
          font-family: var(--font-display);
          font-size: clamp(2.5rem, 7vw, 6rem);
          font-weight: 800; line-height: 1.0;
          letter-spacing: -0.02em; margin-bottom: 24px;
        }
        .contact-big .outline-text { -webkit-text-stroke: 2px var(--accent); color: transparent; }
        .contact-sub { color: var(--muted); font-size: 1.05rem; margin-bottom: 40px; max-width: 480px; margin-left: auto; margin-right: auto; }
        .contact-links { display: flex; justify-content: center; gap: 16px; flex-wrap: wrap; }

        /* ─── FOOTER ─── */
        footer {
          border-top: 1px solid var(--border);
          padding: 32px; display: flex;
          align-items: center; justify-content: space-between;
          max-width: 1100px; margin: 0 auto;
        }
        .footer-note { font-family: var(--font-mono); font-size: 0.7rem; color: var(--muted); }
        .footer-note span { color: var(--accent); }

        /* ─── REVEAL ─── */
        .reveal { opacity: 0; transform: translateY(28px); transition: opacity 0.7s ease, transform 0.7s ease; }
        .reveal.visible { opacity: 1; transform: translateY(0); }

        /* ─── CURSOR ─── */
        .cursor {
          position: fixed; width: 8px; height: 8px;
          background: var(--accent); border-radius: 50%;
          pointer-events: none; z-index: 9998;
          transition: transform 0.15s, opacity 0.15s;
          mix-blend-mode: screen;
        }
        .cursor-ring {
          position: fixed; width: 36px; height: 36px;
          border: 1px solid rgba(124,106,255,0.5); border-radius: 50%;
          pointer-events: none; z-index: 9997;
          transition: transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94), opacity 0.2s;
        }

        /* ─── PARTICLES ─── */
        #particles { position: fixed; inset: 0; pointer-events: none; z-index: 0; overflow: hidden; }
        .particle {
          position: absolute; width: 2px; height: 2px;
          background: var(--accent); border-radius: 50%; opacity: 0;
          animation: floatUp var(--dur) ease-in-out infinite;
          animation-delay: var(--delay);
        }
        @keyframes floatUp {
          0%   { transform: translateY(100vh) scale(0); opacity: 0; }
          10%  { opacity: 0.6; }
          90%  { opacity: 0.3; }
          100% { transform: translateY(-10vh) scale(1.5); opacity: 0; }
        }

        /* ─── RESPONSIVE ─── */
        @media (max-width: 768px) {
          nav { padding: 16px 20px; }
          .nav-links { display: none; }
          section { padding: 80px 20px; }
          #about .about-grid { grid-template-columns: 1fr; gap: 40px; }
          footer { flex-direction: column; gap: 12px; text-align: center; padding: 24px 20px; }
        }

        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: var(--bg); }
        ::-webkit-scrollbar-thumb { background: var(--accent); border-radius: 2px; }
      `}} />

      <div className="cursor" id="cursor"></div>
      <div className="cursor-ring" id="cursorRing"></div>
      <div id="particles"></div>

      {/* LOADER */}
      <div id="loader">
        <div className="loader-letters" id="loaderLetters">
          <span>V</span><span>A</span><span>I</span><span>B</span><span>H</span><span>A</span><span>V</span>
          <span>&nbsp;</span>
          <span>.</span><span>p</span><span>y</span>
        </div>
        <div className="loader-sub" id="loaderSub">loading model weights… please wait</div>
        <div className="loader-bar"></div>
      </div>

      {/* NAV */}
      <nav id="navbar">
        <a href="#hero" className="nav-logo">vaibhav.py</a>
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#stack">Stack</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#experience">Journey</a></li>
          <li><a href="#achievements">Wins</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* HERO */}
      <section id="hero">
        <div className="hero-grid"></div>
        <div className="hero-glow"></div>
        <div className="hero-tag" id="heroTag">// vaibhav_chourey · gwalior, india</div>
        <p className="hero-greeting" id="heroGreeting">Hi, I'm</p>
        <h1 className="hero-title" id="heroTitle">
          Vaibhav<br/>
          <span className="line-accent">Chourey</span>
        </h1>
        <p className="hero-subtitle" id="heroSub">
          AI &amp; ML undergraduate building <em>intelligent systems</em> — from NLP pipelines to computer vision and beyond.
        </p>
        <div className="hero-btns" id="heroBtns">
          <a href="#projects" className="btn-primary">View My Work</a>
          <a href="mailto:choureyvaibhav143@gmail.com" className="btn-outline">Get In Touch</a>
        </div>
        <div className="hero-badges" id="heroBadges">
          <span className="badge gold">🥈 AMD Slingshot Runner-Up</span>
          <span className="badge">🌾 Pune Agri Hackathon Finalist</span>
          <span className="badge">🤖 AI for Bharat Top 200</span>
        </div>

        <div className="scroll-ticker" id="scrollTicker">
          <div className="ticker-inner">
            <span>ML · NLP · COMPUTER VISION · RECOMMENDATION SYSTEMS · HACKATHONS · AI PIPELINES</span>
            <span>·</span>
            <span>ML · NLP · COMPUTER VISION · RECOMMENDATION SYSTEMS · HACKATHONS · AI PIPELINES</span>
            <span>·</span>
            <span>ML · NLP · COMPUTER VISION · RECOMMENDATION SYSTEMS · HACKATHONS · AI PIPELINES</span>
            <span>·</span>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about">
        <div className="section-eyebrow reveal">The Human Behind The Models</div>
        <h2 className="section-heading reveal">Hello, I'm <span>Vaibhav</span></h2>

        <div className="about-grid">
          <div className="about-text reveal">
            <p>
              I'm a <strong>B.Tech AIML student at MITS Gwalior</strong> with a deep curiosity for building systems that actually think. From my first experiment with OpenCV to fine-tuning DistilBERT, every project has been a step toward understanding what machines can really do.
            </p>
            <p>
              I work across the full ML spectrum — data preprocessing, feature engineering, model training, hyperparameter tuning, and evaluation. My projects range from <strong>hybrid NLP classifiers</strong> to <strong>computer vision emergency systems</strong>, often built under hackathon pressure (which turns out to be a great teacher).
            </p>
            <p>
              I'm also a <strong>Graphic Designer at Google Developer Groups (GDG) MITS-DU</strong>, where I bridge the gap between engineering and communication — translating complex AI concepts into visuals that actually make sense to people.
            </p>
            <p>
              I believe the best ML isn't the most complex — it's the most <strong>reliable, explainable, and purposeful</strong>. And I'm still learning. Enthusiastically.
            </p>
          </div>

          <div className="about-stats reveal">
            <div className="stat-card">
              <div className="stat-num">8.75</div>
              <div className="stat-label">CGPA at MITS Gwalior, B.Tech AIML</div>
            </div>
            <div className="stat-card">
              <div className="stat-num">6+</div>
              <div className="stat-label">End-to-end ML projects built from scratch</div>
            </div>
            <div className="stat-card">
              <div className="stat-num">10+</div>
              <div className="stat-label">Hackathon recognitions including national finalists</div>
            </div>
            <div className="stat-card">
              <div className="stat-num">E2E</div>
              <div className="stat-label">End-to-End pipeline capability: transforming raw data to Scikit-Learn models, deployed via Flask backends</div>
            </div>
          </div>
        </div>
      </section>

      {/* TECH STACK */}
      <div id="stack">
        <div className="inner">
          <div className="stack-header">
            <div className="section-eyebrow reveal">Tools I Actually Use</div>
            <h2 className="section-heading reveal">My Tech <span>Stack</span></h2>
          </div>
          <div className="skills-grid">
            <div className="skill-group reveal">
              <div className="skill-group-title">Languages</div>
              <div className="skill-tags">
                <span className="skill-tag">Python</span>
                <span className="skill-tag">C++</span>
                <span className="skill-tag">SQL</span>
              </div>
            </div>
            <div className="skill-group reveal">
              <div className="skill-group-title">Machine Learning</div>
              <div className="skill-tags">
                <span className="skill-tag">Supervised Learning</span>
                <span className="skill-tag">Unsupervised Learning</span>
                <span className="skill-tag">Deep Learning</span>
                <span className="skill-tag">Feature Engineering</span>
                <span className="skill-tag">Hyperparameter Tuning</span>
                <span className="skill-tag">Model Evaluation</span>
              </div>
            </div>
            <div className="skill-group reveal">
              <div className="skill-group-title">NLP & AI</div>
              <div className="skill-tags">
                <span className="skill-tag">FastText</span>
                <span className="skill-tag">DistilBERT</span>
                <span className="skill-tag">Text Classification</span>
                <span className="skill-tag">Intent Detection</span>
              </div>
            </div>
            <div className="skill-group reveal">
              <div className="skill-group-title">Frameworks & Tools</div>
              <div className="skill-tags">
                <span className="skill-tag">Scikit-Learn</span>
                <span className="skill-tag">Keras</span>
                <span className="skill-tag">OpenCV</span>
                <span className="skill-tag">Pandas</span>
                <span className="skill-tag">NumPy</span>
                <span className="skill-tag">FastAPI</span>
              </div>
            </div>
            <div className="skill-group reveal">
              <div className="skill-group-title">Recommendation Systems</div>
              <div className="skill-tags">
                <span className="skill-tag">Content-Based Filtering</span>
                <span className="skill-tag">Similarity Scoring</span>
              </div>
            </div>
            <div className="skill-group reveal">
              <div className="skill-group-title">Dev & Data</div>
              <div className="skill-tags">
                <span className="skill-tag">Git</span>
                <span className="skill-tag">GitHub</span>
                <span className="skill-tag">MySQL</span>
                <span className="skill-tag">Data Preprocessing</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* PROJECTS */}
      <section id="projects">
        <div className="section-eyebrow reveal">What I've Actually Built</div>
        <h2 className="section-heading reveal">Projects That <span>Ship</span></h2>
        <p className="reveal" style={{ color: 'var(--muted)', maxWidth: '560px', marginTop: '8px' }}>
          Every project here was built with real constraints — deadlines, messy data, and the stubborn belief that it should work.
        </p>

        <div className="projects-grid">
          <div className="project-card reveal">
            <div className="project-visual" style={{ background: 'linear-gradient(135deg, rgba(124,106,255,0.15), rgba(56,189,248,0.08))' }}>
              <span className="icon">🧠</span>
            </div>
            <div className="project-body">
              <div className="project-meta">NLP · Hybrid Pipeline</div>
              <div className="project-title">Hybrid NLP Text Classification</div>
              <p className="project-desc">Combined FastText embeddings with ML probability threshold logic to build a more reliable text classifier. Achieved 15% higher classification accuracy over the baseline FastText model through iterative experimentation and feature-level tuning.</p>
              <div className="project-chips">
                <span className="chip">FastText</span>
                <span className="chip">DistilBERT</span>
                <span className="chip">Scikit-Learn</span>
                <span className="chip">Python</span>
              </div>
            </div>
          </div>

          <div className="project-card reveal">
            <div className="project-visual" style={{ background: 'linear-gradient(135deg, rgba(56,189,248,0.12), rgba(124,106,255,0.08))' }}>
              <span className="icon">📊</span>
            </div>
            <div className="project-body">
              <div className="project-meta">Risk Modelling · Prediction</div>
              <div className="project-title">Startup Risk Scoring Platform</div>
              <p className="project-desc">A multi-signal risk engine that monitors four operational dimensions of a startup to produce a single Startup Risk Score (SRS) from 0–100. Includes a churn model that predicts not just whether customers will leave, but when.</p>
              <div className="project-chips">
                <span className="chip">Scikit-Learn</span>
                <span className="chip">Pandas</span>
                <span className="chip">Supabase</span>
                <span className="chip">FastAPI</span>
              </div>
            </div>
          </div>

          <div className="project-card reveal">
            <div className="project-visual" style={{ background: 'linear-gradient(135deg, rgba(34,197,94,0.1), rgba(124,106,255,0.08))' }}>
              <span className="icon">🌾</span>
            </div>
            <div className="project-body">
              <div className="project-meta">Agriculture · Anomaly Detection</div>
              <div className="project-title">AgroMind OS</div>
              <p className="project-desc">Predictive intelligence system for landless farmers using anomaly detection models. Built a data fusion layer that processes environmental metrics (soil, weather, crop signals) to improve crop risk assessment accuracy and deliver actionable alerts.</p>
              <div className="project-chips">
                <span className="chip">Anomaly Detection</span>
                <span className="chip">Data Fusion</span>
                <span className="chip">OpenCV</span>
                <span className="chip">Python</span>
              </div>
            </div>
          </div>

          <div className="project-card reveal">
            <div className="project-visual" style={{ background: 'linear-gradient(135deg, rgba(239,68,68,0.1), rgba(124,106,255,0.08))' }}>
              <span className="icon">🚨</span>
            </div>
            <div className="project-body">
              <div className="project-meta">Computer Vision · Emergency Systems</div>
              <div className="project-title">LifeLink – Emergency Response</div>
              <p className="project-desc">Real-time road accident detection using a computer vision pipeline with automated emergency alert triggering. Engineered a robust backend to process visual data and integrate with frontend dashboards for rapid emergency response.</p>
              <div className="project-chips">
                <span className="chip">YOLOv8</span>
                <span className="chip">Python</span>
                <span className="chip">FastAPI</span>
                <span className="chip">Supabase</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE / JOURNEY */}
      <section id="experience">
        <div className="section-eyebrow reveal">Where I've Been</div>
        <h2 className="section-heading reveal">The <span>Journey</span> So Far</h2>
        <p className="reveal" style={{ color: 'var(--muted)', marginTop: '8px', maxWidth: '500px' }}>
          Early days, real work. Every step has pushed me closer to understanding how AI systems work at their core.
        </p>

        <div className="timeline">
          <div className="timeline-item reveal">
            <div className="timeline-date">Jan 2025 — Present</div>
            <div className="timeline-role">Graphic Designer</div>
            <div className="timeline-company">Google Developer Groups (GDG) MITS-DU · Volunteer</div>
            <p className="timeline-desc">
              Designing visual assets for workshops, hackathons, and community events — improving engagement and reach. Collaborating closely with engineers to translate technical AI/ML concepts into clean, communicative visuals. It turns out good design and good ML have a lot in common: clarity wins.
            </p>
          </div>

          <div className="timeline-item reveal">
            <div className="timeline-date">2024 — Present</div>
            <div className="timeline-role">ML Project Builder</div>
            <div className="timeline-company">Independent · Hackathons & Academic Projects</div>
            <p className="timeline-desc">
              Built end-to-end ML systems including NLP pipelines, computer vision emergency detectors, risk scoring platforms, and agriculture intelligence systems. Competed in national hackathons — AMD Slingshot (Runner-Up), Pune Agri Hackathon (Finalist), and AI for Bharat (Top 200).
            </p>
          </div>

          <div className="timeline-item reveal">
            <div className="timeline-date">2024 — 2028 (Expected)</div>
            <div className="timeline-role">B.Tech, Artificial Intelligence</div>
            <div className="timeline-company">Madhav Institute of Technology & Science, Gwalior · CGPA 8.75</div>
            <p className="timeline-desc">
              Studying the full breadth of AI — from statistical foundations and linear algebra to deep learning, NLP, and computer vision. The coursework is rigorous; the hackathons are where theory meets reality. Expected graduation June 2028.
            </p>
          </div>

          <div className="timeline-item reveal">
            <div className="timeline-date">2010 — 2023</div>
            <div className="timeline-role">Secondary & Higher Secondary</div>
            <div className="timeline-company">Shri Tagore Vidya Mandir School, India</div>
            <p className="timeline-desc">
              Built the curiosity that led here. Science, maths, and the realisation that computers could be more than calculators — they could learn.
            </p>
          </div>
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <div id="achievements">
        <div className="inner">
          <div className="section-eyebrow reveal">Recognition</div>
          <h2 className="section-heading reveal">Hackathon <span>Highlights</span></h2>
          <p className="reveal" style={{ color: 'var(--muted)', marginTop: '8px' }}>
            Competing under pressure with real stakes. These are the ones that made the cut.
          </p>

          <div className="ach-grid">
            <div className="ach-card reveal">
              <div className="ach-icon">🥈</div>
              <div>
                <div className="ach-title">AMD Slingshot — Central India Runner-Up</div>
                <div className="ach-sub">Regional runner-up out of hundreds of teams. A high-stakes hardware + AI challenge demanding both technical depth and delivery under tight deadlines.</div>
              </div>
            </div>
            <div className="ach-card reveal">
              <div className="ach-icon">🌾</div>
              <div>
                <div className="ach-title">Pune Agri Hackathon 2026 — Finalist</div>
                <div className="ach-sub">Selected as a national finalist for AgroMind OS — a predictive intelligence system for landless farmers. Real-world impact, evaluated by domain experts.</div>
              </div>
            </div>
            <div className="ach-card reveal">
              <div className="ach-icon">🤖</div>
              <div>
                <div className="ach-title">AI for Bharat — Top 200</div>
                <div className="ach-sub">Ranked in the Top 200 nationally in the AI for Bharat challenge, competing against students and professionals from across the country.</div>
              </div>
            </div>
            <div className="ach-card reveal">
              <div className="ach-icon">🇮🇳🇮🇱</div>
              <div>
                <div className="ach-title">India-Israel Hackathon 2025</div>
                <div className="ach-sub"> Selected as a national finalist from INDIA to represent INDIA at Tel Aviv, Israel, an international hacking challenge with the theme of the hackathon</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CONTACT */}
      <section id="contact">
        <div className="contact-inner">
          <div className="section-eyebrow reveal">That's a Wrap (For Now)</div>
          <h2 className="contact-big reveal">
            Let's Build<br/>
            Something <span className="outline-text">Smart</span>
          </h2>
          <p className="contact-sub reveal">
            Whether it's a collab, an internship, a project idea, or just a conversation about AI — reach out. I read every message.
          </p>
          <div className="contact-links reveal">
            <a href="mailto:[EMAIL_ADDRESS]" className="btn-primary">📨 choureyvaibhav143@gmail.com</a>
            <a href="https://github.com/Vaibhav21C" target="_blank" rel="noopener noreferrer" className="btn-outline">GitHub</a>
            <a href="https://www.linkedin.com/in/vaibhav-chourey" target="_blank" rel="noopener noreferrer" className="btn-outline">LinkedIn</a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="footer-note">
          Built with <span>♥</span>, Python, and one too many epochs of gradient descent.
        </div>
        <div className="footer-note">
          <span>Vaibhav Chourey</span> · Gwalior, India · 2025
        </div>
      </footer>
    </>
  );
}