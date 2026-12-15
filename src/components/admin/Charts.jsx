// Small black-and-white charts (no chart library needed)

const short = (n) => {
  if (n >= 1000000) return '₱' + (n / 1000000).toFixed(1).replace('.0', '') + 'M'
  if (n >= 1000) return '₱' + (n / 1000).toFixed(n >= 10000 ? 0 : 1).replace('.0', '') + 'K'
  return '₱' + n
}

const niceMax = (v) => {
  if (v <= 0) return 1000
  const exp = Math.pow(10, Math.floor(Math.log10(v)))
  const f = v / exp
  return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * exp
}

// Vertical bars. data = [{ label, value }]
export function BarChart({ data, labelEvery = 1 }) {
  const W = 640, H = 260
  const m = { l: 52, r: 8, t: 12, b: 30 }
  const max = niceMax(Math.max(...data.map((d) => d.value), 0))
  const innerW = W - m.l - m.r
  const innerH = H - m.t - m.b
  const step = innerW / data.length
  const barW = Math.min(step * 0.62, 44)
  const ticks = [0, 1, 2, 3, 4].map((i) => (max / 4) * i)
  const y = (v) => m.t + innerH - (v / max) * innerH

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className='adm-chart' role='img' aria-label='Sales chart'>
      {ticks.map((t) => (
        <g key={t}>
          <line x1={m.l} x2={W - m.r} y1={y(t)} y2={y(t)} stroke='#e3e3e3' strokeWidth='1' />
          <text x={m.l - 8} y={y(t) + 4} textAnchor='end' fontSize='11' fill='#6b6b6b'>{short(t)}</text>
        </g>
      ))}
      {data.map((d, i) => {
        const cx = m.l + step * i + step / 2
        const h = innerH - (y(d.value) - m.t)
        return (
          <g key={d.label + i}>
            <rect x={cx - barW / 2} y={y(d.value)} width={barW} height={Math.max(h, d.value > 0 ? 2 : 0)} fill='#111'>
              <title>{`${d.label}: ${short(d.value)}`}</title>
            </rect>
            {i % labelEvery === 0 && (
              <text x={cx} y={H - 10} textAnchor='middle' fontSize='11' fill='#6b6b6b'>{d.label}</text>
            )}
          </g>
        )
      })}
    </svg>
  )
}

// Horizontal bars made with HTML. data = [{ label, value }]
export function HBars({ data, format = (v) => v }) {
  const max = Math.max(...data.map((d) => d.value), 1)
  return (
    <div className='adm-hbars'>
      {data.map((d) => (
        <div key={d.label} className='adm-hbar'>
          <div className='adm-hbar__top'>
            <span>{d.label}</span>
            <span className='adm-hbar__val'>{format(d.value)}</span>
          </div>
          <div className='adm-hbar__track'>
            <div className='adm-hbar__fill' style={{ width: `${(d.value / max) * 100}%` }} />
          </div>
        </div>
      ))}
    </div>
  )
}