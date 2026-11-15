import { ImageResponse } from 'next/og'

export const alt = 'Tahiel Pedevilla — Freelance Web Developer for Agencies'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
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
          backgroundColor: '#101216',
          color: '#F4F4F5',
          fontFamily: 'Arial',
        }}
      >
        <div style={{ display: 'flex', color: '#3478F6', fontSize: 24, letterSpacing: 8 }}>
          FREELANCE WEB DEVELOPER
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ fontFamily: 'Arial', fontSize: 76, fontWeight: 700, letterSpacing: -3 }}>
            Tahiel Pedevilla
          </div>
          <div style={{ color: '#3478F6', fontFamily: 'Arial', fontSize: 38, letterSpacing: -1 }}>
            Extra development hands for your team.
          </div>
        </div>
        <div style={{ display: 'flex', color: '#A1A1AA', fontFamily: 'Arial', fontSize: 24 }}>
          Webflow · WordPress · Framer · React · Next.js
        </div>
      </div>
    ),
    size,
  )
}
