import { useState } from 'react';

const DATA = [
  { label: 'Mon', value: 40 },
  { label: 'Tue', value: 65 },
  { label: 'Wed', value: 48 },
  { label: 'Thu', value: 82 },
  { label: 'Fri', value: 75 },
  { label: 'Sat', value: 100 },
  { label: 'Sun', value: 70 },
];

const W = 300;
const H = 180;
const PAD = 18;
const LBL_H = 26;

export default function LineChart({ data = DATA }) {
  const [hovered, setHovered] = useState(null);
  const maxVal = Math.max(...data.map(d => d.value));
  const minVal = Math.min(...data.map(d => d.value));
  const range = maxVal - minVal || 1;

  const pts = data.map((d, i) => ({
    x: PAD + (i / (data.length - 1)) * (W - PAD * 2),
    y: PAD + (1 - (d.value - minVal) / range) * (H - PAD * 2),
    ...d,
  }));

  const line = pts.map(p => `${p.x},${p.y}`).join(' ');
  const area =
    `M${pts[0].x},${H} ` +
    pts.map(p => `L${p.x},${p.y}`).join(' ') +
    ` L${pts[pts.length - 1].x},${H} Z`;

  return (
    <div className="chart-svg-wrapper">
      <svg
        viewBox={`0 0 ${W} ${H + LBL_H}`}
        preserveAspectRatio="xMidYMid meet"
        aria-label="Orders trend line chart"
      >
        <defs>
          <linearGradient id="lineAreaBlue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.20" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
          </linearGradient>
        </defs>

        {[0.25, 0.5, 0.75].map(f => {
          const y = PAD + f * (H - PAD * 2);
          return (
            <line
              key={f}
              x1={PAD} y1={y}
              x2={W - PAD} y2={y}
              stroke="var(--border-subtle)"
              strokeWidth="1"
              strokeDasharray="3 4"
            />
          );
        })}

        <path d={area} fill="url(#lineAreaBlue)" />

        <polyline
          points={line}
          fill="none"
          stroke="#3b82f6"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {pts.map((p, i) => {
          const isHov = hovered === i;
          return (
            <g
              key={i}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              style={{ cursor: 'pointer' }}
            >
              <circle
                cx={p.x} cy={p.y} r={isHov ? 5.5 : 4}
                fill="var(--bg-surface)"
                stroke="#3b82f6"
                strokeWidth={isHov ? 3 : 2}
              />

              {isHov && (
                <>
                  <rect
                    x={p.x - 18} y={p.y - 28}
                    width={36} height={20}
                    rx="4" fill="#1d4ed8"
                  />
                  <text
                    x={p.x} y={p.y - 14}
                    textAnchor="middle"
                    fontSize="11" fontWeight="700"
                    fill="white"
                    fontFamily="var(--font-heading)"
                  >
                    {p.value}
                  </text>
                </>
              )}

              <text
                x={p.x} y={H + LBL_H - 7}
                textAnchor="middle"
                fontSize="11"
                fontWeight={isHov ? '700' : '400'}
                fill={isHov ? '#2563eb' : 'var(--text-sub)'}
                fontFamily="var(--font-body)"
              >
                {p.label}
              </text>
            </g>
          );
        })}

        <line
          x1={PAD} y1={H}
          x2={W - PAD} y2={H}
          stroke="var(--border-default)" strokeWidth="1"
        />
      </svg>
    </div>
  );
}
