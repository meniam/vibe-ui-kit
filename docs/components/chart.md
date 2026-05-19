# Chart

Обёртка над `recharts` для стилизованных графиков. Предоставляет контейнер с токенами цветов, стилизованный тултип и легенду. Поддерживает любые типы диаграмм Recharts: линии, столбцы, круговые и др.

---

## Использование

```tsx
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  type ChartConfig,
} from 'vibe-ui-kit'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts'

const chartConfig: ChartConfig = {
  desktop: { label: 'Desktop', color: 'oklch(0.546 0.245 262)' },
  mobile:  { label: 'Mobile',  color: 'oklch(0.627 0.194 149)' },
}

const data = [
  { month: 'Янв', desktop: 186, mobile: 80 },
  { month: 'Фев', desktop: 305, mobile: 200 },
  { month: 'Мар', desktop: 237, mobile: 120 },
]

// Линейный график
<ChartContainer config={chartConfig} className="h-64 w-full">
  <LineChart data={data}>
    <CartesianGrid strokeDasharray="3 3" />
    <XAxis dataKey="month" />
    <YAxis />
    <ChartTooltip content={<ChartTooltipContent />} />
    <Line type="monotone" dataKey="desktop" stroke="var(--color-desktop)" strokeWidth={2} />
    <Line type="monotone" dataKey="mobile"  stroke="var(--color-mobile)"  strokeWidth={2} />
  </LineChart>
</ChartContainer>

// Столбчатый график с легендой
<ChartContainer config={chartConfig} className="h-64 w-full">
  <BarChart data={data}>
    <CartesianGrid strokeDasharray="3 3" />
    <XAxis dataKey="month" />
    <YAxis />
    <ChartTooltip content={<ChartTooltipContent />} />
    <ChartLegend content={<ChartLegendContent />} />
    <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} />
    <Bar dataKey="mobile"  fill="var(--color-mobile)"  radius={4} />
  </BarChart>
</ChartContainer>
```

---

## ChartConfig

Словарь настроек для серий данных. Ключи совпадают с `dataKey` в Recharts.

```ts
type ChartConfig = Record<
  string,
  { label?: string; color?: string; icon?: React.ComponentType }
>
```

| Поле    | Тип                    | Описание                                    |
| ------- | ---------------------- | ------------------------------------------- |
| `label` | `string`               | Читаемое название — отображается в тултипе и легенде |
| `color` | `string`               | Цвет серии. Становится CSS-переменной `--color-<key>` |
| `icon`  | `React.ComponentType`  | Иконка серии (опционально)                  |

Цвета доступны как `var(--color-<key>)` внутри `ChartContainer`.

---

## Пропсы ChartContainer

| Проп        | Тип          | Описание                                   |
| ----------- | ------------ | ------------------------------------------ |
| `config`    | `ChartConfig`| Конфигурация серий данных                  |
| `className` | `string`     | CSS-классы (по умолчанию `aspect-video`)   |
| `children`  | `ReactNode`  | Диаграмма Recharts (обёрнутая `ResponsiveContainer`) |

---

## Компоненты

| Компонент              | Описание                                                        |
| ---------------------- | --------------------------------------------------------------- |
| `ChartContainer`       | Обёртка с контекстом, CSS-переменными, `ResponsiveContainer`   |
| `ChartTooltip`         | Реэкспорт `Tooltip` из Recharts                                |
| `ChartTooltipContent`  | Стилизованное содержимое тултипа                               |
| `ChartLegend`          | Реэкспорт `Legend` из Recharts                                 |
| `ChartLegendContent`   | Стилизованное содержимое легенды                               |

---

## Пропсы ChartTooltipContent

| Проп        | Тип      | По умолчанию | Описание                          |
| ----------- | -------- | ------------ | --------------------------------- |
| `active`    | `boolean`| —            | Передаётся Recharts автоматически |
| `payload`   | `array`  | —            | Данные точки, передаётся Recharts |
| `label`     | `string` | —            | Заголовок тултипа                 |
| `hideLabel` | `boolean`| `false`      | Скрыть заголовок                  |
| `className` | `string` | —            | Дополнительные CSS-классы         |

---

## Экспорты

```ts
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from 'vibe-ui-kit'

import type {
  ChartContainerProps,
  ChartTooltipContentProps,
  ChartLegendContentProps,
  ChartConfig,
} from 'vibe-ui-kit'

// tv()-конфиги
import { chartContainer, chartTooltipContent } from 'vibe-ui-kit'
```

---

## Смотрите также

- [../colors.md](../colors.md) — цветовая палитра для `color` в конфиге
- `src/components/ui/Chart/Chart.tsx` — реализация
- [Recharts docs](https://recharts.org/en-US/api) — полный API диаграмм
