import { ImageResponse } from 'next/og'
 
export const runtime = 'edge'
 
export const size = {
  width: 32,
  height: 32,
}
export const contentType = 'image/png'
 
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          background: '#FBFBFB', 
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 100 100"
          style={{ display: 'flex' }}
        >
          <defs>
            <linearGradient id="adGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#2D2D2D', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: '#000000', stopOpacity: 1 }} />
            </linearGradient>
          </defs>

          {/* Combined A + D Geometry */}
          <path
            d="M20 80 L50 20 L80 80 M50 20 L50 80 Q80 80 80 50 Q80 20 50 20"
            stroke="url(#adGradient)"
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          
          {/* Precision Node */}
          <circle 
            cx="50" 
            cy="80" 
            r="7" 
            fill="#1A1A1A"
            stroke="#FBFBFB"
            strokeWidth="4"
          />
        </svg>
      </div>
    ),
    { ...size }
  )
}