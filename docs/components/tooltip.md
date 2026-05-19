# Tooltip

Подсказка при наведении. Требует обёртки в `TooltipProvider`.

## Import

```tsx
import { Tooltip, TooltipProvider, TooltipTrigger, TooltipContent } from 'vibe-ui-kit'
```

## Usage

```tsx
<TooltipProvider>
  <Tooltip content="Текст подсказки">
    <Button>Наведи на меня</Button>
  </Tooltip>
</TooltipProvider>
```

## Props

| Prop | Type | Default | Описание |
|------|------|---------|----------|
| `content` | `ReactNode` | — | Текст подсказки (краткий вариант) |
| `side` | `top` \| `right` \| `bottom` \| `left` | `top` | Сторона появления |
| `align` | `start` \| `center` \| `end` | `center` | Выравнивание по оси |
| `sideOffset` | `number` | `4` | Отступ от триггера (px) |
| `delayDuration` | `number` | `200` | Задержка появления (ms) |

## Examples

### Подсказка с HTML-контентом

```tsx
<TooltipProvider>
  <Tooltip>
    <TooltipTrigger asChild>
      <IconButton icon={InfoIcon} />
    </TooltipTrigger>
    <TooltipContent>
      <div className="space-y-1">
        <p className="font-medium">Заголовок</p>
        <p className="text-muted-foreground">Подробное описание функции</p>
      </div>
    </TooltipContent>
  </Tooltip>
</TooltipProvider>
```

### Провайдер с глобальными настройками

```tsx
// Оборачиваем приложение
<TooltipProvider delayDuration={100} skipDelayDuration={0}>
  <App />
</TooltipProvider>
```
