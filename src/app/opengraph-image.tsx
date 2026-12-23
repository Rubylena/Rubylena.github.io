import { ImageResponse } from 'next/og'

export const alt = 'Grace Effiong, Frontend & DevOps Engineer'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: 96,
        background: '#18181b',
        color: '#f4f4f5',
      }}
    >
      <div style={{ fontSize: 84 }}>Grace Effiong</div>
      <div style={{ fontSize: 42, marginTop: 24, color: '#2dd4bf' }}>
        Frontend & DevOps Engineer
      </div>
      <div style={{ fontSize: 32, marginTop: 48, color: '#a1a1aa' }}>
        graceeffiong.me
      </div>
    </div>,
    size,
  )
}
