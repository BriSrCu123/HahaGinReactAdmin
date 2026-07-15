import { useMemo, useState } from 'react';
import Mock from 'mockjs';

const days = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];

const buildBarData = () => days.map(d => ({ label: d, value: Mock.mock('@integer(800, 3200)') }));
const buildLineData = () => Array.from({ length: 12 }).map((_, i) => ({
  label: `${i + 1}月`,
  value: Mock.mock('@integer(40, 95)'),
}));

const miniStats = [
  { label: '页面浏览', value: '48,210', trend: '12.4%', dir: 'up' as const, color: '#0d9488' },
  { label: '独立访客', value: '12,830', trend: '8.1%', dir: 'up' as const, color: '#10b981' },
  { label: '平均停留', value: '4m 32s', trend: '2.3%', dir: 'down' as const, color: '#06b6d4' },
  { label: '跳出率', value: '38.6%', trend: '1.2%', dir: 'down' as const, color: '#0ea5e9' },
];

const sources = [
  { label: '搜索引擎', pct: 42, color: '#0d9488' },
  { label: '直接访问', pct: 26, color: '#14b8a6' },
  { label: '外部链接', pct: 18, color: '#2dd4bf' },
  { label: '社交媒体', pct: 14, color: '#99f6e4' },
];

export default function Analytics() {
  const [barData] = useState(buildBarData);
  const [lineData] = useState(buildLineData);

  const barGeom = useMemo(() => {
    const CW = 640, CH = 240, PL = 40, PR = 12, PT = 12, PB = 32;
    const plotW = CW - PL - PR, plotH = CH - PT - PB;
    const maxVal = Math.max(...barData.map(d => d.value)) * 1.15;
    const slot = plotW / barData.length;
    const barW = slot * 0.5;
    return {
      CW, CH, PL, PR, PT, PB, plotH, maxVal, slot, barW,
      bars: barData.map((d, i) => ({
        x: PL + i * slot + (slot - barW) / 2,
        h: (d.value / maxVal) * plotH,
        y: PT + plotH - (d.value / maxVal) * plotH,
        ...d,
      })),
      ticks: [0, 0.25, 0.5, 0.75, 1].map(p => Math.round(maxVal * p)),
    };
  }, [barData]);

  const lineGeom = useMemo(() => {
    const CW = 640, CH = 240, PL = 40, PR = 12, PT = 12, PB = 32;
    const plotW = CW - PL - PR, plotH = CH - PT - PB;
    const pts = lineData.map((d, i) => ({
      x: PL + (i / (lineData.length - 1)) * plotW,
      y: PT + plotH - (d.value / 100) * plotH,
      ...d,
    }));
    const linePath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ');
    const areaPath = `${linePath} L${pts[pts.length - 1].x},${PT + plotH} L${pts[0].x},${PT + plotH} Z`;
    return { CW, CH, PL, PT, PB, plotH, pts, linePath, areaPath };
  }, [lineData]);

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h2 className="page-title">数据看板</h2>
          <p className="page-sub">近 7 天流量与转化趋势分析</p>
        </div>
        <div className="toolbar">
          <select className="form-select" style={{ height: 36 }}>
            <option>最近 7 天</option>
            <option>最近 30 天</option>
            <option>最近 90 天</option>
          </select>
          <button className="btn btn-ghost">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
            导出报表
          </button>
        </div>
      </div>

      {/* Mini stats */}
      <div className="stat-grid">
        {miniStats.map(s => (
          <div className="glass-card mini-stat" key={s.label}>
            <span className="mini-label">{s.label}</span>
            <span className="mini-value" style={{ color: s.color }}>{s.value}</span>
            <span className={`mini-trend ${s.dir}`}>{s.dir === 'up' ? '↑' : '↓'} {s.trend} <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>较上周</span></span>
          </div>
        ))}
      </div>

      <div className="bento-row" style={{ gridTemplateColumns: 'minmax(0,1.4fr) minmax(0,1fr)' }}>
        {/* Bar chart */}
        <div className="glass-card padded-card">
          <h3>每日活跃用户</h3>
          <svg viewBox={`0 0 ${barGeom.CW} ${barGeom.CH}`} className="bar-chart">
            {barGeom.ticks.map((v, i) => {
              const y = barGeom.PT + barGeom.plotH - (v / barGeom.maxVal) * barGeom.plotH;
              return <g key={i}><line x1={barGeom.PL} y1={y} x2={barGeom.CW - barGeom.PR} y2={y} stroke="rgba(148,163,184,0.1)" /><text x={barGeom.PL - 8} y={y + 4} textAnchor="end" fontSize="10" fill="#94a3b8">{v}</text></g>;
            })}
            {barGeom.bars.map((b, i) => (
              <g key={i}>
                <rect className="bar" x={b.x} y={b.y} width={barGeom.barW} height={b.h} rx="6" fill="url(#barGrad)" />
                <text x={b.x + barGeom.barW / 2} y={barGeom.CH - 8} textAnchor="middle" fontSize="10" fill="#94a3b8">{b.label}</text>
              </g>
            ))}
            <defs><linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#14b8a6" /><stop offset="100%" stopColor="#0d9488" /></linearGradient></defs>
          </svg>
        </div>

        {/* Source distribution */}
        <div className="glass-card padded-card">
          <h3>流量来源</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 8 }}>
            {sources.map(s => (
              <div key={s.label}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 6 }}>
                  <span style={{ color: 'var(--text-body)', fontWeight: 500 }}>{s.label}</span>
                  <span style={{ color: 'var(--text-muted)' }}>{s.pct}%</span>
                </div>
                <div style={{ height: 8, borderRadius: 4, background: 'rgba(0,0,0,0.05)', overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${s.pct}%`, borderRadius: 4, background: s.color, transition: 'width 0.8s ease' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Line chart */}
      <div className="glass-card padded-card">
        <h3>转化率趋势（全年）</h3>
        <svg viewBox={`0 0 ${lineGeom.CW} ${lineGeom.CH}`} className="bar-chart">
          {[0, 25, 50, 75, 100].map((v, i) => {
            const y = lineGeom.PT + lineGeom.plotH - (v / 100) * lineGeom.plotH;
            return <g key={i}><line x1={lineGeom.PL} y1={y} x2={lineGeom.CW - 12} y2={y} stroke="rgba(148,163,184,0.1)" /><text x={lineGeom.PL - 8} y={y + 4} textAnchor="end" fontSize="10" fill="#94a3b8">{v}%</text></g>;
          })}
          <defs><linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="rgba(20,184,166,0.22)" /><stop offset="100%" stopColor="rgba(20,184,166,0.01)" /></linearGradient></defs>
          <path d={lineGeom.areaPath} fill="url(#lineGrad)" />
          <path d={lineGeom.linePath} fill="none" stroke="#14b8a6" strokeWidth="2.5" strokeLinejoin="round" />
          {lineGeom.pts.map((p, i) => (
            <g key={i}>
              <circle cx={p.x} cy={p.y} r="3" fill="#fff" stroke="#14b8a6" strokeWidth="2" />
              <text x={p.x} y={lineGeom.CH - 8} textAnchor="middle" fontSize="10" fill="#94a3b8">{p.label}</text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}
