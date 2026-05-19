import type { Meta, StoryObj } from '@storybook/react'
import {
  Bar as RechartsBar,
  BarChart,
  CartesianGrid,
  Line as RechartsLine,
  LineChart,
  XAxis,
  YAxis,
} from 'recharts'

import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from './Chart'

const meta: Meta<typeof ChartContainer> = {
  title: 'Components/Chart',
  component: ChartContainer,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Набор компонентов для визуализации данных на базе **Recharts**.

\`ChartContainer\` принимает \`config\` — объект с метаданными серий (label, color) и генерирует
CSS-переменные \`--color-<key>\`. Это позволяет передавать цвета через \`stroke="var(--color-desktop)"\`
напрямую в Recharts-компоненты.

| Подкомпонент | Описание |
|---|---|
| \`ChartContainer\` | Корневой контейнер, оборачивает в \`ResponsiveContainer\` с \`aspect-video\` |
| \`ChartTooltip\` | Ре-экспорт \`Tooltip\` из Recharts |
| \`ChartTooltipContent\` | Стилизованный контент тултипа, читает config из контекста |
| \`ChartLegend\` | Ре-экспорт \`Legend\` из Recharts |
| \`ChartLegendContent\` | Стилизованный контент легенды |
        `,
      },
    },
  },
  argTypes: {
    config: {
      description:
        'Метаданные серий: `{ [key]: { label, color } }`. Генерирует CSS-переменные `--color-<key>`.',
      control: false,
      table: {
        type: { summary: 'ChartConfig' },
      },
    },
    className: {
      description: 'Дополнительные CSS-классы контейнера.',
      control: 'text',
    },
  },
}

export default meta
type Story = StoryObj<typeof ChartContainer>

const data = [
  { month: 'Янв', desktop: 186, mobile: 80 },
  { month: 'Фев', desktop: 305, mobile: 200 },
  { month: 'Мар', desktop: 237, mobile: 120 },
  { month: 'Апр', desktop: 73, mobile: 190 },
  { month: 'Май', desktop: 209, mobile: 130 },
  { month: 'Июн', desktop: 214, mobile: 140 },
]

const chartConfig: ChartConfig = {
  desktop: { label: 'Desktop', color: 'oklch(0.546 0.245 262)' },
  mobile: { label: 'Mobile', color: 'oklch(0.627 0.194 149)' },
}

// ── Line ──────────────────────────────────────────────────────────────────────

export const LineChart_: Story = {
  name: 'Line — линейный график',
  parameters: {
    docs: {
      description: {
        story:
          'Линейный график с тултипом. Цвета серий задаются через `ChartConfig` и используются как CSS-переменные.',
      },
    },
  },
  render: () => (
    <ChartContainer config={chartConfig} className="h-64 w-full">
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <ChartTooltip content={<ChartTooltipContent />} />
        <RechartsLine
          type="monotone"
          dataKey="desktop"
          stroke="var(--color-desktop)"
          strokeWidth={2}
        />
        <RechartsLine
          type="monotone"
          dataKey="mobile"
          stroke="var(--color-mobile)"
          strokeWidth={2}
        />
      </LineChart>
    </ChartContainer>
  ),
}

// ── Default ───────────────────────────────────────────────────────────────────

export const Default: Story = { ...LineChart_ }

// ── Bar ───────────────────────────────────────────────────────────────────────

export const BarChart_: Story = {
  name: 'Bar — столбчатая диаграмма',
  parameters: {
    docs: {
      description: {
        story:
          'Столбчатая диаграмма с тултипом и легендой. `ChartLegendContent` читает `label` из `config` для подписей серий.',
      },
    },
  },
  render: () => (
    <ChartContainer config={chartConfig} className="h-64 w-full">
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <ChartTooltip content={<ChartTooltipContent />} />
        <ChartLegend content={<ChartLegendContent />} />
        <RechartsBar dataKey="desktop" fill="var(--color-desktop)" radius={4} />
        <RechartsBar dataKey="mobile" fill="var(--color-mobile)" radius={4} />
      </BarChart>
    </ChartContainer>
  ),
}
