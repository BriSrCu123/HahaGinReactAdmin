import { useState, useCallback } from 'react';
import { mockDashboardData } from '../../mock/dashboard';
import { useTilt } from '../../hooks/useTilt';
import CountUp from '../../components/Dashboard/CountUp';
import type { TodoItem, MonitorItem } from '../../mock/dashboard';
import './index.css';

/* ---------- Sub-components ---------- */

function GlassCard({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const { ref, onMouseMove, onMouseLeave } = useTilt<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`glass-card ${className}`}
      style={{ animationDelay: `${delay * 0.06}s` }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
    >
      {children}
    </div>
  );
}

function PriorityBadge({ p }: { p: TodoItem['priority'] }) {
  const map = { high: ['高', '#dc2626', 'rgba(220,38,38,0.1)'], medium: ['中', '#f59e0b', 'rgba(245,158,11,0.1)'], low: ['低', '#94a3b8', 'rgba(148,163,184,0.1)'] };
  const [label, color, bg] = map[p];
  return <span className="priority-badge" style={{ color, background: bg }}>{label}</span>;
}

function MonitorBar({ item }: { item: MonitorItem }) {
  const barColor = item.value < 70 ? '#16a34a' : item.value < 90 ? '#f59e0b' : '#dc2626';
  return (
    <div className="monitor-row">
      <div className="monitor-label">{item.label}</div>
      <div className="monitor-bar-bg">
        <div className="monitor-bar-fill" style={{ width: `${item.value}%`, background: barColor }} />
      </div>
      <div className="monitor-value" style={{ color: barColor }}>{item.value}%</div>
    </div>
  );
}

const quickActionIcons: Record<string, React.ReactElement> = {
  'user-plus': <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></svg>,
  'shield': <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  'settings': <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>,
  'file-text': <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>,
  'download': <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>,
  'help-circle': <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>,
};

/* ========== Main Dashboard ========== */

export default function Dashboard() {
  const data = mockDashboardData();
  const [activePeriod, setActivePeriod] = useState(1);
  const [tooltip, setTooltip] = useState<{ x: number; y: number; label: string; value: number } | null>(null);
  const [todos, setTodos] = useState(data.todos);
  const [hoveredDot, setHoveredDot] = useState<number | null>(null);

  const { greeting } = data;
  const greetText = greeting.hour < 6 ? '夜深了' : greeting.hour < 12 ? '早上好' : greeting.hour < 18 ? '下午好' : '晚上好';

  // Chart
  const PL = 48, PR = 16, PT = 8, PB = 32, CW = 600, CH = 220;
  const plotW = CW - PL - PR, plotH = CH - PT - PB;
  const maxVal = Math.max(...data.trendData.values) * 1.15;
  const points = data.trendData.values.map((v, i) => ({
    x: PL + (i / (data.trendData.values.length - 1)) * plotW,
    y: PT + plotH - (v / maxVal) * plotH,
    label: data.trendData.labels[i],
    value: v,
  }));
  const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ');
  const areaPath = `${linePath} L${points[points.length - 1].x},${PT + plotH} L${points[0].x},${PT + plotH} Z`;
  const yTicks = [0, 0.25, 0.5, 0.75, 1].map(p => Math.round(maxVal * p));

  const handleChartHover = useCallback((e: React.MouseEvent<SVGSVGElement>) => {
    const svg = e.currentTarget;
    const rect = svg.getBoundingClientRect();
    const mx = ((e.clientX - rect.left) / rect.width) * CW;
    let nearest = points[0];
    let minD = Infinity;
    points.forEach((p, i) => { const d = Math.abs(p.x - mx); if (d < minD) { minD = d; nearest = p; setHoveredDot(i); } });
    minD < 40 ? setTooltip({ x: nearest.x, y: nearest.y, label: nearest.label, value: nearest.value }) : setTooltip(null);
  }, [points]);

  // Donut
  const C = 2 * Math.PI * 60;
  let offset = 0;

  const toggleTodo = (id: number) => setTodos(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));

  return (
    <div className="dashboard">
      {/* ===== Row 1: Welcome + Quick Actions ===== */}
      <div className="bento-row bento-row-top">
        <GlassCard className="welcome-card" delay={0}>
          <div className="welcome-top">
            <div className="welcome-greeting">
              <h2>{greetText}，西柚 👋</h2>
              <p className="welcome-date">{greeting.date} 星期{greeting.weekday}</p>
            </div>
            <div className="welcome-status">
              <span className="status-dot"></span>系统运行正常
            </div>
          </div>
          <div className="welcome-quick">
            {data.quickStats.map((q, i) => (
              <div className="quick-item" key={i}>
                <span className="quick-value" style={{ color: q.color }}>{q.value}</span>
                <span className="quick-label">{q.label}</span>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="quick-actions-card" delay={1}>
          <h3>快捷入口</h3>
          <div className="quick-grid">
            {data.quickActions.map((a, i) => (
              <div className="quick-action-item" key={i}>
                <div className="action-icon" style={{ background: `${a.color}14`, color: a.color }}>
                  {quickActionIcons[a.icon]}
                </div>
                <span>{a.label}</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* ===== Row 2: Stat Cards ===== */}
      <div className="stat-grid">
        {data.stats.map((s, i) => (
          <GlassCard className="stat-card" key={i} delay={2 + i}>
            <div className="stat-icon" style={{ background: s.iconBg }}>
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke={s.iconColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: s.iconPath }} />
            </div>
            <div className="stat-info">
              <span className="stat-value">
                {s.isPercent
                  ? <CountUp end={s.rawValue} duration={1400} suffix="%" />
                  : <CountUp end={s.rawValue} duration={1400} />}
              </span>
              <span className="stat-label">{s.label}</span>
            </div>
            <div className={`stat-trend ${s.trendDir}`}>
              {s.trendDir === 'up' ? '↑' : '↓'} {s.trend}
            </div>
          </GlassCard>
        ))}
      </div>

      {/* ===== Row 3: Chart + Donut + Monitor ===== */}
      <div className="bento-row bento-row-mid">
        <GlassCard className="chart-card wide" delay={6}>
          <div className="chart-header">
            <h3>访问趋势</h3>
            <div className="period-tabs">
              {data.trendPeriods.map((p, i) => (
                <button key={p} className={`period-tab${i === activePeriod ? ' active' : ''}`} onClick={() => setActivePeriod(i)}>{p}</button>
              ))}
            </div>
          </div>
          <div className="mock-chart">
            <svg viewBox={`0 0 ${CW} ${CH}`} className="area-chart" onMouseMove={handleChartHover} onMouseLeave={() => { setTooltip(null); setHoveredDot(null); }}>
              {yTicks.map((v, i) => {
                const y = PT + plotH - (v / maxVal) * plotH;
                return <g key={i}><line x1={PL} y1={y} x2={CW - PR} y2={y} stroke="rgba(148,163,184,0.1)" strokeWidth="1" /><text x={PL - 8} y={y + 4} textAnchor="end" fontSize="10" fill="#94a3b8">{v}</text></g>;
              })}
              {points.map((p, i) => <text key={i} x={p.x} y={CH - 6} textAnchor="middle" fontSize="10" fill="#94a3b8">{p.label}</text>)}
              <line x1={PL} y1={PT} x2={PL} y2={PT + plotH} stroke="rgba(148,163,184,0.15)" strokeWidth="1" />
              <defs><linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="rgba(20,184,166,0.22)" /><stop offset="100%" stopColor="rgba(20,184,166,0.01)" /></linearGradient></defs>
              <path d={areaPath} fill="url(#areaGrad)" />
              <path d={linePath} fill="none" stroke="#14b8a6" strokeWidth="2.5" strokeLinejoin="round" />
              {points.map((p, i) => (
                <circle key={i} cx={p.x} cy={p.y} r={hoveredDot === i ? 5 : 3} fill={hoveredDot === i ? '#14b8a6' : '#fff'} stroke="#14b8a6" strokeWidth={hoveredDot === i ? 2.5 : 2} style={{ transition: 'r 0.15s ease' }} />
              ))}
              {tooltip && (
                <g><line x1={tooltip.x} y1={PT} x2={tooltip.x} y2={PT + plotH} stroke="rgba(20,184,166,0.25)" strokeWidth="1" strokeDasharray="4 2" />
                <rect x={tooltip.x - 46} y={tooltip.y - 36} width="92" height="26" rx="6" fill="rgba(15,42,46,0.88)" />
                <text x={tooltip.x} y={tooltip.y - 19} textAnchor="middle" fontSize="11" fontWeight="600" fill="#fff">{tooltip.label}  {tooltip.value}</text></g>
              )}
            </svg>
          </div>
        </GlassCard>

        <GlassCard className="monitor-card" delay={7}>
          <h3>系统监控</h3>
          <div className="monitor-list">
            {data.monitors.map((m, i) => <MonitorBar key={i} item={m} />)}
          </div>
        </GlassCard>

        <GlassCard className="donut-card" delay={8}>
          <h3>用户分布</h3>
          <div className="donut-chart">
            <svg viewBox="0 0 160 160" width="150" height="150">
              <circle cx="80" cy="80" r="60" fill="none" stroke="rgba(20,184,166,0.06)" strokeWidth="24" />
              {data.donut.segments.map((seg, i) => {
                const dashLen = (seg.pct / 100) * C;
                const gap = C - dashLen;
                const el = <circle key={i} cx="80" cy="80" r="60" fill="none" stroke={seg.color} strokeWidth="24" strokeDasharray={`${dashLen} ${gap}`} strokeDashoffset={`${-offset}`} transform="rotate(-90 80 80)" strokeLinecap="round" />;
                offset += dashLen;
                return el;
              })}
              <text x="80" y="76" textAnchor="middle" fontSize="20" fontWeight="700" fill="#0f2a2e">{data.donut.total.toLocaleString()}</text>
              <text x="80" y="96" textAnchor="middle" fontSize="11" fill="#94a3b8">总用户</text>
            </svg>
          </div>
          <div className="donut-legend">
            {data.donut.segments.map((seg, i) => (
              <span key={i}><i style={{ background: seg.color }}></i>{seg.label} {seg.pct}%</span>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* ===== Row 4: Notifications + Todos + Logins ===== */}
      <div className="bento-row bento-row-bottom">
        <GlassCard className="notification-card" delay={9}>
          <h3>系统通知</h3>
          <div className="notif-list">
            {data.notifications.map((n) => (
              <div className={`notif-item${n.read ? ' read' : ''}`} key={n.id}>
                <span className="notif-icon">{n.icon}</span>
                <div className="notif-content">
                  <span className="notif-title">{n.title}</span>
                  <span className="notif-desc">{n.desc}</span>
                </div>
                <span className="notif-time">{n.time}</span>
                {!n.read && <span className="notif-dot"></span>}
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="todo-card" delay={10}>
          <div className="card-title-row">
            <h3>待办事项</h3>
            <span className="todo-count">{todos.filter(t => !t.done).length} 项待办</span>
          </div>
          <div className="todo-list">
            {todos.map((t) => (
              <div className={`todo-item${t.done ? ' done' : ''}`} key={t.id} onClick={() => toggleTodo(t.id)}>
                <div className={`todo-check${t.done ? ' checked' : ''}`}>
                  {t.done && <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>}
                </div>
                <div className="todo-content">
                  <span className="todo-title">{t.title}</span>
                  <span className="todo-deadline">{t.deadline}</span>
                </div>
                <PriorityBadge p={t.priority} />
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="login-card" delay={11}>
          <h3>最近登录</h3>
          <div className="login-list">
            {data.recentLogins.map((l, i) => (
              <div className="login-item" key={i}>
                <span className="login-avatar">{l.avatar}</span>
                <div className="login-info">
                  <span className="login-name">{l.name}</span>
                  <span className="login-meta">{l.device}</span>
                </div>
                <div className="login-right">
                  <span className="login-ip">{l.ip}</span>
                  <span className="login-time">{l.time}</span>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* ===== Row 5: Activity Table ===== */}
      <GlassCard className="activity-card" delay={12}>
        <h3>最近操作</h3>
        <table className="activity-table">
          <thead><tr><th>用户</th><th>操作</th><th>时间</th><th>状态</th></tr></thead>
          <tbody>
            {data.activities.map((a, i) => (
              <tr key={i}><td>{a.user}</td><td>{a.action}</td><td>{a.time}</td><td><span className={`badge ${a.status}`}>{a.statusLabel}</span></td></tr>
            ))}
          </tbody>
        </table>
      </GlassCard>
    </div>
  );
}
