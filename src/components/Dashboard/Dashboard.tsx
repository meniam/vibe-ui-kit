import * as React from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

// ── Helpers ────────────────────────────────────────────────────────────────
function sparkPoints(data: number[], w = 72, h = 28): string {
  const min = Math.min(...data)
  const max = Math.max(...data)
  const range = max - min || 1
  return data
    .map((v, i) => `${(i / (data.length - 1)) * w},${h - ((v - min) / range) * h}`)
    .join(' ')
}

function initials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
}

// ── Types ──────────────────────────────────────────────────────────────────
type TxStatus = 'Completed' | 'Pending' | 'Failed'

interface KpiItem {
  value: string
  label: string
  delta: number
  positive: boolean
  spark: number[]
}

interface Transaction {
  date: string
  user: string
  action: string
  amount: string
  status: TxStatus
}

interface TopUser {
  name: string
  amount: string
  color: string
}

// ── Mock Data ──────────────────────────────────────────────────────────────
const KPI_DATA: KpiItem[] = [
  {
    value: '$48,295',
    label: 'Revenue',
    delta: +12.4,
    positive: true,
    spark: [32, 28, 35, 40, 38, 45, 42, 50, 48, 55, 53, 60],
  },
  {
    value: '2,841',
    label: 'Active Users',
    delta: +8.1,
    positive: true,
    spark: [20, 22, 19, 25, 28, 24, 30, 29, 33, 31, 36, 35],
  },
  {
    value: '94.2%',
    label: 'Uptime',
    delta: -0.3,
    positive: false,
    spark: [95, 96, 94, 97, 93, 96, 94, 95, 94, 93, 94, 94],
  },
  {
    value: '1,205',
    label: 'Orders',
    delta: +23.7,
    positive: true,
    spark: [40, 45, 42, 50, 55, 52, 60, 65, 63, 70, 72, 80],
  },
]

const CHART_DATA = Array.from({ length: 30 }, (_, i) => {
  const d = new Date(2026, 3, i + 1)
  const revenue = Math.round(1200 + Math.sin(i * 0.4) * 300 + i * 25 + (i % 7) * 80)
  const orders = Math.round(45 + Math.sin(i * 0.3 + 1) * 15 + i * 1.2)
  return {
    date: `${d.getDate()} ${d.toLocaleString('en', { month: 'short' })}`,
    revenue,
    orders,
    ordersScaled: orders * 20,
  }
})

const TRANSACTIONS: Transaction[] = [
  {
    date: '18 May 2026',
    user: 'Alice Johnson',
    action: 'Purchase',
    amount: '$249.00',
    status: 'Completed',
  },
  { date: '18 May 2026', user: 'Bob Smith', action: 'Refund', amount: '$79.00', status: 'Pending' },
  {
    date: '17 May 2026',
    user: 'Carol White',
    action: 'Purchase',
    amount: '$499.00',
    status: 'Completed',
  },
  {
    date: '17 May 2026',
    user: 'David Brown',
    action: 'Withdrawal',
    amount: '$150.00',
    status: 'Failed',
  },
  {
    date: '16 May 2026',
    user: 'Eva Martinez',
    action: 'Purchase',
    amount: '$89.00',
    status: 'Completed',
  },
  {
    date: '16 May 2026',
    user: 'Frank Lee',
    action: 'Deposit',
    amount: '$1,200.00',
    status: 'Completed',
  },
  {
    date: '15 May 2026',
    user: 'Grace Kim',
    action: 'Purchase',
    amount: '$329.00',
    status: 'Pending',
  },
  {
    date: '15 May 2026',
    user: 'Henry Wang',
    action: 'Refund',
    amount: '$49.00',
    status: 'Completed',
  },
  {
    date: '14 May 2026',
    user: 'Iris Chen',
    action: 'Purchase',
    amount: '$179.00',
    status: 'Completed',
  },
  {
    date: '14 May 2026',
    user: 'Jack Taylor',
    action: 'Withdrawal',
    amount: '$500.00',
    status: 'Failed',
  },
]

const TOP_USERS: TopUser[] = [
  { name: 'Alice Johnson', amount: '$12,450', color: '#7c5cfc' },
  { name: 'Frank Lee', amount: '$9,830', color: '#06b6d4' },
  { name: 'Carol White', amount: '$7,290', color: '#22c55e' },
  { name: 'Eva Martinez', amount: '$5,640', color: '#f59e0b' },
  { name: 'Grace Kim', amount: '$4,120', color: '#ef4444' },
]

// ── Nav items ──────────────────────────────────────────────────────────────
const NAV_ITEMS = [
  {
    label: 'Dashboard',
    active: true,
    icon: (
      <svg
        width="17"
        height="17"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
  },
  {
    label: 'Analytics',
    active: false,
    icon: (
      <svg
        width="17"
        height="17"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
  {
    label: 'Orders',
    active: false,
    icon: (
      <svg
        width="17"
        height="17"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <path d="M16 10a4 4 0 0 1-8 0" />
      </svg>
    ),
  },
  {
    label: 'Users',
    active: false,
    icon: (
      <svg
        width="17"
        height="17"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    label: 'Products',
    active: false,
    icon: (
      <svg
        width="17"
        height="17"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
        <line x1="12" y1="22.08" x2="12" y2="12" />
      </svg>
    ),
  },
  {
    label: 'Settings',
    active: false,
    icon: (
      <svg
        width="17"
        height="17"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
      </svg>
    ),
  },
]

// ── Status colours ─────────────────────────────────────────────────────────
const STATUS_STYLE: Record<TxStatus, { bg: string; color: string }> = {
  Completed: { bg: 'rgba(34,197,94,0.12)', color: '#22c55e' },
  Pending: { bg: 'rgba(251,191,36,0.12)', color: '#fbbf24' },
  Failed: { bg: 'rgba(239,68,68,0.12)', color: '#ef4444' },
}

// ── Design tokens ──────────────────────────────────────────────────────────
const C = {
  bg: '#0b0c13',
  surface: '#12131d',
  card: '#181926',
  border: 'rgba(255,255,255,0.07)',
  accent: '#7c5cfc',
  text: '#e4e4f0',
  muted: '#6b6b80',
  success: '#22c55e',
  danger: '#ef4444',
  cyan: '#06b6d4',
  mono: "'JetBrains Mono', 'Fira Code', monospace",
  sans: "'Sora', system-ui, sans-serif",
}

// ── Sub-components ─────────────────────────────────────────────────────────

function Avatar({
  name,
  color,
  size,
  ring = false,
}: {
  name: string
  color: string
  size: number
  ring?: boolean
}) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        background: color + '20',
        border: `2px solid ${color}${ring ? '60' : '35'}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: size * 0.34,
        fontWeight: 700,
        color,
        flexShrink: 0,
        cursor: 'pointer',
        fontFamily: C.sans,
      }}
    >
      {initials(name)}
    </div>
  )
}

function IconBtn({ children, badge = false }: { children: React.ReactNode; badge?: boolean }) {
  return (
    <button
      style={{
        width: 36,
        height: 36,
        background: C.card,
        border: `1px solid ${C.border}`,
        borderRadius: 8,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        color: C.muted,
        position: 'relative',
        flexShrink: 0,
      }}
    >
      {children}
      {badge && (
        <div
          style={{
            position: 'absolute',
            top: 7,
            right: 7,
            width: 7,
            height: 7,
            borderRadius: '50%',
            background: C.danger,
            border: `1.5px solid ${C.surface}`,
          }}
        />
      )}
    </button>
  )
}

function KpiCard({ value, label, delta, positive, spark }: KpiItem) {
  const color = positive ? C.success : C.danger
  return (
    <div
      style={{
        background: C.card,
        border: `1px solid ${C.border}`,
        borderRadius: 14,
        padding: '20px 20px 18px',
      }}
    >
      <div
        style={{
          fontSize: 11,
          color: C.muted,
          fontWeight: 600,
          letterSpacing: '0.5px',
          textTransform: 'uppercase',
          marginBottom: 10,
        }}
      >
        {label}
      </div>
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
        <div>
          <div
            style={{
              fontSize: 26,
              fontWeight: 700,
              fontFamily: C.mono,
              letterSpacing: '-0.5px',
              lineHeight: 1.1,
              color: C.text,
            }}
          >
            {value}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 10 }}>
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke={color}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {positive ? (
                <polyline points="18 15 12 9 6 15" />
              ) : (
                <polyline points="6 9 12 15 18 9" />
              )}
            </svg>
            <span style={{ fontSize: 12.5, fontWeight: 600, color, fontFamily: C.mono }}>
              {positive ? '+' : ''}
              {delta}%
            </span>
            <span style={{ fontSize: 11, color: C.muted }}>vs last mo.</span>
          </div>
        </div>
        <svg
          width="72"
          height="28"
          viewBox="0 0 72 28"
          style={{ overflow: 'visible', flexShrink: 0 }}
        >
          <polyline
            points={sparkPoints(spark)}
            fill="none"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={0.85}
          />
        </svg>
      </div>
    </div>
  )
}

// ── Dashboard ──────────────────────────────────────────────────────────────

export function Dashboard() {
  return (
    <div
      style={{
        display: 'flex',
        height: '100vh',
        background: C.bg,
        color: C.text,
        fontFamily: C.sans,
        fontSize: 14,
        overflow: 'hidden',
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 2px; }
        input::placeholder { color: ${C.muted}; }
        button { font-family: inherit; }
      `}</style>

      {/* ── Sidebar ── */}
      <aside
        style={{
          width: 224,
          background: C.surface,
          borderRight: `1px solid ${C.border}`,
          display: 'flex',
          flexDirection: 'column',
          padding: '24px 0',
          flexShrink: 0,
        }}
      >
        {/* Logo */}
        <div style={{ padding: '0 20px 32px', display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            style={{
              width: 34,
              height: 34,
              background: `linear-gradient(135deg, ${C.accent}, #a78bfa)`,
              borderRadius: 9,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: `0 0 20px ${C.accent}44`,
              flexShrink: 0,
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
            </svg>
          </div>
          <span style={{ fontWeight: 700, fontSize: 16.5, letterSpacing: '-0.4px' }}>Pulse</span>
        </div>

        {/* Nav */}
        <nav
          style={{ flex: 1, padding: '0 12px', display: 'flex', flexDirection: 'column', gap: 2 }}
        >
          {NAV_ITEMS.map((item) => (
            <div
              key={item.label}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '9px 12px',
                borderRadius: 8,
                cursor: 'pointer',
                background: item.active ? 'rgba(124,92,252,0.15)' : 'transparent',
                color: item.active ? C.accent : C.muted,
                fontWeight: item.active ? 600 : 400,
                fontSize: 13.5,
              }}
            >
              {item.icon}
              {item.label}
              {item.active && (
                <div
                  style={{
                    marginLeft: 'auto',
                    width: 5,
                    height: 5,
                    borderRadius: '50%',
                    background: C.accent,
                  }}
                />
              )}
            </div>
          ))}
        </nav>

        {/* User card */}
        <div
          style={{
            margin: '12px',
            padding: '12px',
            borderRadius: 10,
            background: C.card,
            border: `1px solid ${C.border}`,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <Avatar name="Eugene J" color={C.accent} size={32} />
          <div style={{ overflow: 'hidden' }}>
            <div style={{ fontSize: 12.5, fontWeight: 600 }}>Eugene J.</div>
            <div style={{ fontSize: 11, color: C.muted }}>Administrator</div>
          </div>
        </div>
      </aside>

      {/* ── Main ── */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* Header */}
        <header
          style={{
            height: 64,
            borderBottom: `1px solid ${C.border}`,
            display: 'flex',
            alignItems: 'center',
            padding: '0 28px',
            gap: 16,
            background: C.surface,
            flexShrink: 0,
          }}
        >
          {/* Search */}
          <div
            style={{
              flex: 1,
              maxWidth: 380,
              background: C.card,
              border: `1px solid ${C.border}`,
              borderRadius: 8,
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '0 14px',
              height: 36,
            }}
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke={C.muted}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              placeholder="Search anything..."
              style={{
                background: 'none',
                border: 'none',
                outline: 'none',
                color: C.text,
                fontSize: 13.5,
                flex: 1,
                fontFamily: C.sans,
              }}
            />
            <kbd
              style={{
                fontSize: 10.5,
                color: C.muted,
                background: 'rgba(255,255,255,0.07)',
                padding: '2px 6px',
                borderRadius: 4,
                fontFamily: C.mono,
                border: 'none',
              }}
            >
              ⌘K
            </kbd>
          </div>

          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8 }}>
            <IconBtn badge>
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
            </IconBtn>
            <IconBtn>
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            </IconBtn>
            <Avatar name="Eugene J" color={C.accent} size={36} ring />
          </div>
        </header>

        {/* Content */}
        <main style={{ flex: 1, overflow: 'auto', padding: 28 }}>
          {/* Page heading */}
          <div style={{ marginBottom: 24 }}>
            <h1 style={{ fontSize: 22, fontWeight: 700, letterSpacing: '-0.5px' }}>Overview</h1>
            <p style={{ fontSize: 13, color: C.muted, marginTop: 3 }}>
              May 18, 2026 · Welcome back, Eugene
            </p>
          </div>

          {/* KPI cards */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: 16,
              marginBottom: 24,
            }}
          >
            {KPI_DATA.map((kpi) => (
              <KpiCard key={kpi.label} {...kpi} />
            ))}
          </div>

          {/* Chart */}
          <div
            style={{
              background: C.card,
              border: `1px solid ${C.border}`,
              borderRadius: 14,
              padding: 24,
              marginBottom: 24,
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: 20,
              }}
            >
              <div>
                <h2 style={{ fontSize: 15, fontWeight: 600 }}>Revenue & Orders</h2>
                <p style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>
                  Last 30 days performance
                </p>
              </div>
              <div style={{ display: 'flex', gap: 18 }}>
                {[
                  { label: 'Revenue', color: C.accent },
                  { label: 'Orders', color: C.cyan },
                ].map((s) => (
                  <div key={s.label} style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                    <div style={{ width: 22, height: 2.5, background: s.color, borderRadius: 2 }} />
                    <span style={{ fontSize: 12, color: C.muted }}>{s.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={CHART_DATA} margin={{ top: 5, right: 5, left: -15, bottom: 0 }}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(255,255,255,0.05)"
                  vertical={false}
                />
                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 11, fill: C.muted, fontFamily: C.mono }}
                  tickLine={false}
                  axisLine={false}
                  interval={4}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: C.muted, fontFamily: C.mono }}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v: number) => `$${(v / 1000).toFixed(1)}k`}
                />
                <Tooltip
                  contentStyle={{
                    background: '#1e1f2e',
                    border: `1px solid ${C.border}`,
                    borderRadius: 8,
                    fontSize: 12,
                    fontFamily: C.mono,
                    boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
                  }}
                  labelStyle={{ color: C.muted, marginBottom: 6, fontSize: 11 }}
                  itemStyle={{ color: C.text }}
                  formatter={(value, name) => {
                    const v = Number(value)
                    if (name === 'ordersScaled') return [Math.round(v / 20), 'orders']
                    return [`$${v.toLocaleString()}`, String(name)]
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke={C.accent}
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4, fill: C.accent, strokeWidth: 0 }}
                />
                <Line
                  type="monotone"
                  dataKey="ordersScaled"
                  stroke={C.cyan}
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4, fill: C.cyan, strokeWidth: 0 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Table + Top Users */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 284px', gap: 16 }}>
            {/* Transactions */}
            <div
              style={{
                background: C.card,
                border: `1px solid ${C.border}`,
                borderRadius: 14,
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  padding: '18px 24px',
                  borderBottom: `1px solid ${C.border}`,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <h2 style={{ fontSize: 15, fontWeight: 600 }}>Recent Transactions</h2>
                <span style={{ fontSize: 12, color: C.accent, cursor: 'pointer' }}>View all →</span>
              </div>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr>
                    {['Date', 'User', 'Action', 'Amount', 'Status'].map((h) => (
                      <th
                        key={h}
                        style={{
                          padding: '10px 24px',
                          textAlign: 'left',
                          fontSize: 10.5,
                          color: C.muted,
                          fontWeight: 600,
                          letterSpacing: '0.6px',
                          textTransform: 'uppercase',
                          borderBottom: `1px solid ${C.border}`,
                        }}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {TRANSACTIONS.map((tx, i) => (
                    <tr
                      key={i}
                      style={{
                        background: i % 2 === 1 ? 'rgba(255,255,255,0.02)' : 'transparent',
                      }}
                    >
                      <td
                        style={{
                          padding: '12px 24px',
                          fontSize: 12,
                          color: C.muted,
                          fontFamily: C.mono,
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {tx.date}
                      </td>
                      <td style={{ padding: '12px 24px', fontSize: 13, fontWeight: 500 }}>
                        {tx.user}
                      </td>
                      <td style={{ padding: '12px 24px', fontSize: 12.5, color: C.muted }}>
                        {tx.action}
                      </td>
                      <td
                        style={{
                          padding: '12px 24px',
                          fontSize: 13,
                          fontFamily: C.mono,
                          fontWeight: 500,
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {tx.amount}
                      </td>
                      <td style={{ padding: '12px 24px' }}>
                        <span
                          style={{
                            display: 'inline-block',
                            padding: '3px 10px',
                            borderRadius: 6,
                            fontSize: 11.5,
                            fontWeight: 600,
                            background: STATUS_STYLE[tx.status].bg,
                            color: STATUS_STYLE[tx.status].color,
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {tx.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Top Users */}
            <div
              style={{
                background: C.card,
                border: `1px solid ${C.border}`,
                borderRadius: 14,
                overflow: 'hidden',
              }}
            >
              <div style={{ padding: '18px 20px', borderBottom: `1px solid ${C.border}` }}>
                <h2 style={{ fontSize: 15, fontWeight: 600 }}>Top Users</h2>
                <p style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>By total revenue</p>
              </div>
              <div>
                {TOP_USERS.map((user, i) => (
                  <div
                    key={user.name}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                      padding: '13px 20px',
                      borderBottom: i < TOP_USERS.length - 1 ? `1px solid ${C.border}` : 'none',
                    }}
                  >
                    <Avatar name={user.name} color={user.color} size={36} />
                    <div style={{ flex: 1, overflow: 'hidden' }}>
                      <div
                        style={{
                          fontSize: 13,
                          fontWeight: 500,
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {user.name}
                      </div>
                      <div style={{ fontSize: 11, color: C.muted, marginTop: 1 }}>
                        #{i + 1} by revenue
                      </div>
                    </div>
                    <div
                      style={{
                        fontSize: 13,
                        fontFamily: C.mono,
                        fontWeight: 600,
                        color: C.success,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {user.amount}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
