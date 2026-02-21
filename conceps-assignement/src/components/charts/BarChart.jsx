import { useState } from 'react';

const DATA = [
  { label: 'Jan', value: 65 }, { label: 'Feb', value: 78 },
  { label: 'Mar', value: 55 }, { label: 'Apr', value: 91 },
  { label: 'May', value: 82 }, { label: 'Jun', value: 70 },
  { label: 'Jul', value: 95 }, { label: 'Aug', value: 88 },
  { label: 'Sep', value: 74 }, { label: 'Oct', value: 100 },
  { label: 'Nov', value: 85 }, { label: 'Dec', value: 93 },
];

const SVG_W   = 560;
const SVG_H   = 180;
const PAD_X   = 8;
const PAD_TOP = 20;
const LBL_H   = 26;
const GAP     = 0.30;

export default function BarChart({ data = DATA }) {
  const [hovered, setHovered] = useState(null);
  const maxVal  = Math.max(...data.map(d => d.value));
  const slot    = (SVG_W - PAD_X * 2) / data.length;
  const barW    = slot * (1 - GAP);
  const barOff  = slot * GAP / 2;

  return (
    <div className="chart-svg-wrapper">
      <svg
        viewBox={`0 0 ${SVG_W} ${SVG_H + LBL_H}`}
        preserveAspectRatio="xMidYMid meet"
        aria-label="Monthly revenue bar chart"
      >
        <defs>
          <linearGradient id="barBlue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor="#3b82f6" stopOpacity="1"   />
            <stop offset="100%" stopColor="#2563eb" stopOpacity="0.8" />
          </linearGradient>
          <linearGradient id="barBlueHov" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor="#60a5fa" stopOpacity="1"   />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="1"   />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75, 1].map(f => {
          const y = PAD_TOP + (1 - f) * (SVG_H - PAD_TOP);
          return (
            <line
              key={f}
              x1={PAD_X} y1={y}
              x2={SVG_W - PAD_X} y2={y}
              stroke="var(--border-subtle)"
              strokeWidth="1"
            />
          );
        })}

        {data.map((d, i) => {
          const h    = Math.max(4, (d.value / maxVal) * (SVG_H - PAD_TOP) * 0.93);
          const x    = PAD_X + i * slot + barOff;
          const y    = SVG_H - h;
          const cx   = x + barW / 2;
          const isHov = hovered === i;

          return (
            <g
              key={i}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              style={{ cursor: 'pointer' }}
            >
              {isHov && (
                <rect
                  x={PAD_X + i * slot} y={PAD_TOP}
                  width={slot} height={SVG_H - PAD_TOP}
                  fill="var(--brand-light)" rx="4"
                />
              )}

              <rect
                x={x} y={y} width={barW} height={h}
                rx="4"
                fill={isHov ? 'url(#barBlueHov)' : 'url(#barBlue)'}
              />

              {isHov && (
                <text
                  x={cx} y={y - 7}
                  textAnchor="middle"
                  fontSize="11" fontWeight="700"
                  fill="#2563eb"
                  fontFamily="var(--font-heading)"
                >
                  {d.value}
                </text>
              )}

              <text
                x={cx} y={SVG_H + LBL_H - 7}
                textAnchor="middle"
                fontSize="11"
                fontWeight={isHov ? '700' : '400'}
                fill={isHov ? '#2563eb' : 'var(--text-sub)'}
                fontFamily="var(--font-body)"
              >
                {d.label}
              </text>
            </g>
          );
        })}

        <line
          x1={PAD_X} y1={SVG_H}
          x2={SVG_W - PAD_X} y2={SVG_H}
          stroke="var(--border-default)" strokeWidth="1"
        />
      </svg>
    </div>
  );
}
