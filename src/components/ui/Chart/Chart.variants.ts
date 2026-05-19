import { tv, type VariantProps } from '@/lib/tv'

export const chartContainer = tv({
  base: [
    '[&_.recharts-cartesian-axis-tick_text]:fill-default-500',
    '[&_.recharts-cartesian-grid_line[stroke="#ccc"]]:stroke-default-200/50',
    '[&_.recharts-curve.recharts-tooltip-cursor]:stroke-default-200',
    '[&_.recharts-dot[stroke="#fff"]]:stroke-transparent',
    '[&_.recharts-layer]:outline-none',
    '[&_.recharts-polar-grid_[stroke="#ccc"]]:stroke-default-200',
    '[&_.recharts-radial-bar-background-sector]:fill-default-100',
    '[&_.recharts-rectangle.recharts-tooltip-cursor]:fill-default-100',
    '[&_.recharts-reference-line_[stroke="#ccc"]]:stroke-default-200',
    '[&_.recharts-sector[stroke="#fff"]]:stroke-transparent',
    '[&_.recharts-sector]:outline-none',
    '[&_.recharts-surface]:outline-none',
  ],
})

export const chartTooltipContent = tv({
  base: 'grid min-w-[8rem] items-start gap-1.5 rounded-lg border border-default-200 bg-white px-2.5 py-1.5 text-xs shadow-xl',
})
