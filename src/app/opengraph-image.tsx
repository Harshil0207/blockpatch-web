import { ImageResponse } from 'next/og';
import { SITE } from '@/content/site';

export const alt = SITE.ogImageAlt;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const CELLS = ['#3d8bff', '#9b5cff', '#2ec8e6', '#ff8a2b', '#ffd23f', '#33d17a', '#ff4d5e', '#ff5cb4', '#000000'];

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          backgroundColor: '#000000',
          color: '#ffffff',
          padding: 96,
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 640 }}>
          <div style={{ fontSize: 28, color: '#9b9b9b' }}>Block puzzle for Android and iOS</div>
          <div style={{ fontSize: 84, fontWeight: 700, marginTop: 32, lineHeight: 1 }}>Clear the grid.</div>
          <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1 }}>Chain the combo.</div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', width: 300, gap: 12 }}>
          {CELLS.map((color, index) => (
            <div
              key={index}
              style={{ width: 90, height: 90, borderRadius: 18, backgroundColor: color }}
            />
          ))}
        </div>
      </div>
    ),
    size,
  );
}
