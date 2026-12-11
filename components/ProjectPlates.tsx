import type { PlateId } from '@/lib/data';

/**
 * Hand-built SVG "plates", one per featured project.
 * They illustrate each project's concept (not its UI) and share one visual
 * language: hairline strokes in the bone tone, one vermilion accent.
 */

const S = 'var(--bone-2)';
const A = 'var(--accent)';

function Nlp() {
  const cols = [70, 170, 270];
  const rows = [60, 105, 150, 195, 240];
  return (
    <>
      {cols.slice(0, -1).map((x, ci) =>
        rows.flatMap((y1, ri) =>
          rows.map((y2, rj) =>
            (ri + rj + ci) % 2 === 0 ? (
              <line key={`${ci}-${ri}-${rj}`} x1={x} y1={y1} x2={cols[ci + 1]} y2={y2} stroke={S} strokeOpacity={0.22} />
            ) : null,
          ),
        ),
      )}
      {cols.map((x) => rows.map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r={3.5} fill="var(--ink)" stroke={S} />))}
      {/* threshold gate */}
      <line x1={335} y1={36} x2={335} y2={264} stroke={A} strokeDasharray="4 5" />
      <text x={341} y={50} fill={A} fontSize="10" fontFamily="var(--font-mono)">p ≥ τ</text>
      {rows.map((y, i) => (
        <path key={y} d={`M270 ${y} C 305 ${y}, 315 ${150 + (i - 2) * 14}, 335 ${150 + (i - 2) * 14}`} fill="none" stroke={A} strokeOpacity={0.55} />
      ))}
      <path d="M335 150 H 410" stroke={A} strokeWidth={1.6} />
      <circle cx={416} cy={150} r={6} fill={A} />
    </>
  );
}

function Risk() {
  const waves = [0, 1, 2, 3].map((i) => {
    const y = 70 + i * 52;
    const amp = 10 + (i % 2) * 6;
    let d = `M30 ${y}`;
    for (let x = 30; x <= 210; x += 6) d += ` L${x} ${y + Math.sin((x / 18) + i * 1.7) * amp}`;
    return d;
  });
  return (
    <>
      {waves.map((d, i) => (
        <g key={i}>
          <path d={d} fill="none" stroke={S} strokeOpacity={0.7} />
          <path d={`M210 ${70 + i * 52} C 250 ${70 + i * 52}, 262 150, 300 150`} fill="none" stroke={A} strokeOpacity={0.45} />
        </g>
      ))}
      {/* gauge */}
      <path d="M300 150 A 88 88 0 0 1 388 62" fill="none" stroke={S} strokeOpacity={0.25} strokeWidth={10} />
      <path d="M300 150 A 88 88 0 0 1 388 62" fill="none" stroke={A} strokeWidth={10} strokeDasharray="1 5" />
      {/* tick marks around the gauge arc (centre 388,150; radius 88) */}
      {Array.from({ length: 11 }, (_, i) => {
        const t = (i / 10) * (Math.PI / 2);
        const cx = 388;
        const cy = 150;
        return (
          <line
            key={i}
            x1={cx - Math.cos(t) * 98}
            y1={cy - Math.sin(t) * 98}
            x2={cx - Math.cos(t) * 108}
            y2={cy - Math.sin(t) * 108}
            stroke={S}
            strokeOpacity={0.5}
          />
        );
      })}
      <text x={318} y={176} fill={S} fontSize="10" fontFamily="var(--font-mono)">SRS 0–100</text>
    </>
  );
}

function Agro() {
  const rings = [18, 38, 60, 84, 110, 138];
  return (
    <>
      <g transform="translate(240 150)">
        {rings.map((r, i) => (
          <ellipse key={r} rx={r * 1.55} ry={r} fill="none" stroke={S} strokeOpacity={0.12 + (i % 2) * 0.16} transform={`rotate(${-14 + i * 5})`} />
        ))}
      </g>
      {/* sparse "sensor" lattice */}
      {Array.from({ length: 6 }, (_, i) => Array.from({ length: 4 }, (_, j) => (
        <circle key={`${i}-${j}`} cx={70 + i * 66} cy={55 + j * 62} r={1.6} fill={S} fillOpacity={0.5} />
      )))}
      {/* anomaly */}
      <circle cx={318} cy={104} r={16} fill="none" stroke={A} />
      <circle cx={318} cy={104} r={5} fill={A} />
      <line x1={318} y1={70} x2={318} y2={84} stroke={A} />
      <line x1={318} y1={124} x2={318} y2={138} stroke={A} />
      <line x1={284} y1={104} x2={298} y2={104} stroke={A} />
      <line x1={338} y1={104} x2={352} y2={104} stroke={A} />
      <text x={330} y={160} fill={A} fontSize="10" fontFamily="var(--font-mono)">anomaly</text>
    </>
  );
}

function Vision() {
  return (
    <>
      {/* road in perspective */}
      <path d="M40 280 L 220 60 M 440 280 L 260 60" stroke={S} strokeOpacity={0.5} fill="none" />
      <path d="M240 280 V 60" stroke={S} strokeOpacity={0.35} strokeDasharray="10 12" />
      <line x1={80} y1={60} x2={400} y2={60} stroke={S} strokeOpacity={0.2} />
      {/* detection bracket */}
      {[
        'M268 150 h-16 v16',
        'M348 150 h16 v16',
        'M268 222 h-16 v-16',
        'M348 222 h16 v-16',
      ].map((d) => (
        <path key={d} d={d} fill="none" stroke={A} strokeWidth={1.6} transform="translate(-24 -10)" />
      ))}
      <rect x={256} y={166} width={108} height={46} rx={2} fill="none" stroke={A} strokeOpacity={0.35} strokeDasharray="3 4" transform="translate(-20 -8)" />
      <text x={236} y={122} fill={A} fontSize="10" fontFamily="var(--font-mono)">collision</text>
      <circle cx={420} cy={44} r={5} fill={A} />
      <circle cx={420} cy={44} r={12} fill="none" stroke={A} strokeOpacity={0.5} />
      <circle cx={420} cy={44} r={20} fill="none" stroke={A} strokeOpacity={0.22} />
    </>
  );
}

export default function Plate({ id, label }: { id: PlateId; label: string }) {
  return (
    <svg viewBox="0 0 480 300" role="img" aria-label={label} className="plate" preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id={`grid-${id}`} width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0H0V24" fill="none" stroke="var(--bone)" strokeOpacity="0.05" />
        </pattern>
      </defs>
      <rect width="480" height="300" fill={`url(#grid-${id})`} />
      {id === 'nlp' && <Nlp />}
      {id === 'risk' && <Risk />}
      {id === 'agro' && <Agro />}
      {id === 'vision' && <Vision />}
    </svg>
  );
}
