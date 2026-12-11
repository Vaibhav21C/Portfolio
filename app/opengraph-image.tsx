import { ImageResponse } from 'next/og';

export const alt = 'Vaibhav Chourey — AI & ML Engineer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px',
          background: '#0d0c0a',
          color: '#ece8df',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 26, color: '#b4aea2' }}>
          <div style={{ width: 14, height: 14, borderRadius: 14, background: '#ff6b2c' }} />
          AI &amp; ML engineer · Open to internships
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 112, lineHeight: 1, letterSpacing: -3, fontWeight: 600 }}>Vaibhav Chourey</div>
          <div style={{ marginTop: 28, fontSize: 38, color: '#b4aea2' }}>
            Engineering intelligence for real-world problems.
          </div>
        </div>
        <div style={{ fontSize: 24, color: '#8a8579' }}>NLP · Computer vision · Risk modelling · MITS Gwalior</div>
      </div>
    ),
    size,
  );
}
