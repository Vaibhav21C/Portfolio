'use client';

import { useEffect, useRef } from 'react';

/**
 * Hero visual: a loss landscape drawn as contour lines (marching squares),
 * with particles performing gradient descent into its minima.
 *
 * - Contours are rendered once per resize on a static canvas.
 * - Only a small trail canvas animates; it pauses off-screen / on hidden tabs.
 * - prefers-reduced-motion: draws the finished descent paths once, no animation.
 */

type Well = { fx: number; fy: number; a: number; s: number };

const WELLS: Well[] = [
  { fx: 0.74, fy: 0.36, a: 1.0, s: 0.15 },
  { fx: 0.9, fy: 0.72, a: 0.8, s: 0.12 },
  { fx: 0.58, fy: 0.78, a: 0.62, s: 0.11 },
  { fx: 0.94, fy: 0.12, a: 0.5, s: 0.09 },
];

type Particle = { x: number; y: number; px: number; py: number; calm: number; life: number };

export default function LossSurface() {
  const baseRef = useRef<HTMLCanvasElement>(null);
  const trailRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const base = baseRef.current;
    const trail = trailRef.current;
    if (!base || !trail) return;
    const bctx = base.getContext('2d');
    const tctx = trail.getContext('2d');
    if (!bctx || !tctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarse = window.matchMedia('(pointer: coarse)').matches;

    let w = 0;
    let h = 0;
    let raf = 0;
    let inView = true;
    let wells: { x: number; y: number; a: number; s: number }[] = [];
    let particles: Particle[] = [];
    let step = 1.6;
    let gRef = 0.001;

    const field = (x: number, y: number) => {
      let v = 0;
      for (const k of wells) {
        const dx = x - k.x;
        const dy = y - k.y;
        v -= k.a * Math.exp(-(dx * dx + dy * dy) / (2 * k.s * k.s));
      }
      return v;
    };

    const grad = (x: number, y: number) => {
      let gx = 0;
      let gy = 0;
      for (const k of wells) {
        const dx = x - k.x;
        const dy = y - k.y;
        const e = k.a * Math.exp(-(dx * dx + dy * dy) / (2 * k.s * k.s)) / (k.s * k.s);
        gx += e * dx;
        gy += e * dy;
      }
      return [gx, gy] as const;
    };

    const drawContours = () => {
      const cell = 9; // fine enough that contours read as smooth curves, also on phones
      const cols = Math.ceil(w / cell);
      const rows = Math.ceil(h / cell);
      const vals = new Float32Array((cols + 1) * (rows + 1));
      for (let j = 0; j <= rows; j++) for (let i = 0; i <= cols; i++) vals[j * (cols + 1) + i] = field(i * cell, j * cell);

      bctx.clearRect(0, 0, w, h);
      bctx.lineWidth = 1;
      const levels = 11;
      for (let L = 1; L <= levels; L++) {
        const iso = -L * 0.085;
        bctx.strokeStyle = L % 3 === 0 ? 'rgba(236,232,223,0.30)' : 'rgba(236,232,223,0.13)';
        bctx.beginPath();
        for (let j = 0; j < rows; j++) {
          for (let i = 0; i < cols; i++) {
            const a = vals[j * (cols + 1) + i];
            const b = vals[j * (cols + 1) + i + 1];
            const c = vals[(j + 1) * (cols + 1) + i + 1];
            const d = vals[(j + 1) * (cols + 1) + i];
            const x0 = i * cell;
            const y0 = j * cell;
            const pts: number[] = [];
            const lerp = (p: number, q: number) => (iso - p) / (q - p);
            if ((a < iso) !== (b < iso)) pts.push(x0 + lerp(a, b) * cell, y0); // top
            if ((b < iso) !== (c < iso)) pts.push(x0 + cell, y0 + lerp(b, c) * cell); // right
            if ((d < iso) !== (c < iso)) pts.push(x0 + lerp(d, c) * cell, y0 + cell); // bottom
            if ((a < iso) !== (d < iso)) pts.push(x0, y0 + lerp(a, d) * cell); // left
            if (pts.length === 4) {
              bctx.moveTo(pts[0], pts[1]);
              bctx.lineTo(pts[2], pts[3]);
            } else if (pts.length === 8) {
              bctx.moveTo(pts[0], pts[1]);
              bctx.lineTo(pts[2], pts[3]);
              bctx.moveTo(pts[4], pts[5]);
              bctx.lineTo(pts[6], pts[7]);
            }
          }
        }
        bctx.stroke();
      }

      // minima markers
      bctx.fillStyle = 'rgba(255,107,44,0.9)';
      for (const k of wells) {
        bctx.beginPath();
        bctx.arc(k.x, k.y, 2.4, 0, Math.PI * 2);
        bctx.fill();
      }
    };

    const spawn = (): Particle => {
      const k = wells[Math.floor(Math.random() * wells.length)];
      const r = k.s * (1.4 + Math.random() * 1.2);
      const t = Math.random() * Math.PI * 2;
      const x = k.x + Math.cos(t) * r;
      const y = k.y + Math.sin(t) * r;
      return { x, y, px: x, py: y, calm: 0, life: 0 };
    };

    const advance = (p: Particle) => {
      const [gx, gy] = grad(p.x, p.y);
      const gm = Math.hypot(gx, gy) || 1e-9;
      // normalised descent step that shrinks as the gradient vanishes (like a real minimum)
      const mag = step * Math.min(1, gm / gRef);
      p.px = p.x;
      p.py = p.y;
      p.x -= (gx / gm) * mag;
      p.y -= (gy / gm) * mag;
      p.life++;
      p.calm = mag < 0.12 ? p.calm + 1 : 0;
    };

    const setup = () => {
      const rect = base.parentElement!.getBoundingClientRect();
      w = Math.max(1, Math.floor(rect.width));
      h = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, coarse ? 1.5 : 2);
      for (const c of [base, trail]) {
        c.width = Math.floor(w * dpr);
        c.height = Math.floor(h * dpr);
        c.style.width = `${w}px`;
        c.style.height = `${h}px`;
      }
      bctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      tctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const m = Math.min(w, h);
      wells = WELLS.map((k) => ({ x: k.fx * w, y: k.fy * h, a: k.a, s: k.s * m * (w > h ? 1.25 : 1.6) }));
      step = coarse ? 1.3 : 1.7;
      gRef = 0.15 / (WELLS[0].s * m * 1.25);

      drawContours();
      tctx.clearRect(0, 0, w, h);
      particles = Array.from({ length: coarse ? 12 : 26 }, () => {
        const p = spawn();
        p.life = Math.floor(Math.random() * 120);
        return p;
      });

      if (reduce) {
        // static frame: finished descent paths
        tctx.strokeStyle = 'rgba(255,107,44,0.55)';
        tctx.lineWidth = 1.1;
        for (let n = 0; n < 34; n++) {
          const p = spawn();
          tctx.beginPath();
          tctx.moveTo(p.x, p.y);
          for (let s = 0; s < 220; s++) {
            advance(p);
            tctx.lineTo(p.x, p.y);
            if (p.calm > 10) break;
          }
          tctx.stroke();
        }
      }
    };

    const frame = () => {
      raf = 0;
      if (!inView || document.hidden) return;
      tctx.globalCompositeOperation = 'destination-out';
      tctx.fillStyle = 'rgba(0,0,0,0.07)';
      tctx.fillRect(0, 0, w, h);
      tctx.globalCompositeOperation = 'source-over';
      tctx.lineWidth = 1.3;
      tctx.strokeStyle = 'rgba(255,107,44,0.9)';
      tctx.beginPath();
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        advance(p);
        tctx.moveTo(p.px, p.py);
        tctx.lineTo(p.x, p.y);
        if (p.calm > 24 || p.life > 700) particles[i] = spawn();
      }
      tctx.stroke();
      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (reduce || raf) return;
      raf = requestAnimationFrame(frame);
    };

    setup();
    start();

    let resizeTimer = 0;
    const ro = new ResizeObserver(() => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        setup();
        start();
      }, 150);
    });
    ro.observe(base.parentElement!);

    const io = new IntersectionObserver(([e]) => {
      inView = e.isIntersecting;
      if (inView) start();
    });
    io.observe(base);

    const onVis = () => {
      if (!document.hidden) start();
    };
    document.addEventListener('visibilitychange', onVis);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(resizeTimer);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  return (
    <div className="surface" aria-hidden="true">
      <canvas ref={baseRef} />
      <canvas ref={trailRef} />
    </div>
  );
}
