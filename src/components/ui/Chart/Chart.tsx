/**
 * Chart — набор компонентов для визуализации данных на базе Recharts.
 *
 * Составной API:
 *   ChartContainer   — корневой контейнер, принимает `config` с метаданными серий
 *                      (label, color). Генерирует CSS-переменные `--color-<key>`.
 *   ChartTooltip     — ре-экспорт `Tooltip` из Recharts, вставляется внутрь графика.
 *   ChartTooltipContent — стилизованный контент тултипа, читает config из контекста.
 *   ChartLegend      — ре-экспорт `Legend` из Recharts.
 *   ChartLegendContent  — стилизованный контент легенды.
 *
 * ChartContainer оборачивает детей в `ResponsiveContainer` с `aspect-video`.
 *
 * @example
 *   <ChartContainer config={{ views: { label: 'Просмотры', color: '#6366f1' } }}>
 *     <LineChart data={data}>
 *       <Line dataKey="views" stroke="var(--color-views)" />
 *       <ChartTooltip content={<ChartTooltipContent />} />
 *     </LineChart>
 *   </ChartContainer>
 */
import * as React from 'react'
import { Legend, ResponsiveContainer, Tooltip } from 'recharts'

import { chartContainer, chartTooltipContent } from './Chart.variants'

import { cn } from '@/lib/utils'

// ── Types ─────────────────────────────────────────────────────────────────────

export type ChartConfig = Record<
  string,
  { label?: string; color?: string; icon?: React.ComponentType }
>

// ── Context ───────────────────────────────────────────────────────────────────

const ChartContext = React.createContext<{ config: ChartConfig }>({ config: {} })

// ── Container ─────────────────────────────────────────────────────────────────

export interface ChartContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  config: ChartConfig
  children: React.ReactNode
}

function ChartContainer({ config, className, children, ...props }: ChartContainerProps) {
  const cssVars = Object.entries(config).reduce<Record<string, string>>((acc, [key, value]) => {
    if (value.color) acc[`--color-${key}`] = value.color
    return acc
  }, {})

  return (
    <ChartContext.Provider value={{ config }}>
      <div
        className={cn('flex aspect-video justify-center text-xs', chartContainer(), className)}
        style={cssVars}
        {...props}
      >
        <ResponsiveContainer width="100%" height="100%">
          {children as React.ReactElement}
        </ResponsiveContainer>
      </div>
    </ChartContext.Provider>
  )
}

ChartContainer.displayName = 'ChartContainer'

// ── Tooltip ───────────────────────────────────────────────────────────────────

const ChartTooltip = Tooltip

interface ChartPayloadItem {
  dataKey?: string | number
  value?: number | string
  color?: string
  name?: string
}

export interface ChartTooltipContentProps {
  active?: boolean
  payload?: ChartPayloadItem[]
  label?: string
  hideLabel?: boolean
  className?: string
}

function ChartTooltipContent({
  active,
  payload,
  label,
  hideLabel = false,
  className,
}: ChartTooltipContentProps) {
  const { config } = React.useContext(ChartContext)

  if (!active || !payload?.length) return null

  return (
    <div className={cn(chartTooltipContent(), className)}>
      {!hideLabel && label && <div className="font-medium text-default-900 mb-1">{label}</div>}
      {payload.map((item) => {
        const key = String(item.dataKey ?? '')
        const itemConfig = config[key]
        return (
          <div key={key} className="flex items-center gap-2">
            <div
              className="h-2.5 w-2.5 shrink-0 rounded-full"
              style={{ backgroundColor: item.color ?? `var(--color-${key})` }}
            />
            <span className="text-default-500">{itemConfig?.label ?? key}</span>
            <span className="ml-auto font-medium text-default-900">{item.value}</span>
          </div>
        )
      })}
    </div>
  )
}

ChartTooltipContent.displayName = 'ChartTooltipContent'

// ── Legend ────────────────────────────────────────────────────────────────────

const ChartLegend = Legend

export interface ChartLegendContentProps {
  payload?: { value: string; color?: string }[]
  className?: string
}

function ChartLegendContent({ payload, className }: ChartLegendContentProps) {
  const { config } = React.useContext(ChartContext)

  if (!payload?.length) return null

  return (
    <div className={cn('flex flex-wrap items-center justify-center gap-4 text-xs', className)}>
      {payload.map((item) => {
        const key = item.value
        const itemConfig = config[key]
        return (
          <div key={key} className="flex items-center gap-1.5">
            <div
              className="h-2 w-2 shrink-0 rounded-full"
              style={{ backgroundColor: item.color ?? `var(--color-${key})` }}
            />
            <span className="text-default-600">{itemConfig?.label ?? key}</span>
          </div>
        )
      })}
    </div>
  )
}

ChartLegendContent.displayName = 'ChartLegendContent'

export { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent }
