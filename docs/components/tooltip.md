# Tooltip

Основан на Radix UI `@radix-ui/react-tooltip`. Поддерживает два API: простой (одна обёртка) и составной (primitives).

**Требование:** оберни приложение в `<TooltipProvider>` один раз (обычно в корне).

---

## Использование

### Простой API

```tsx
import { Tooltip, TooltipProvider } from 'vibe-ui-kit'

<TooltipProvider>
  <Tooltip content="Подсказка" side="top" view="default">
    <Button>Наведи</Button>
  </Tooltip>
</TooltipProvider>
```

### Составной API (для HTML-контента и сложных случаев)

```tsx
import { TooltipProvider, TooltipRoot, TooltipTrigger, TooltipContent } from 'vibe-ui-kit'

<TooltipProvider>
  <TooltipRoot>
    <TooltipTrigger asChild>
      <Button>Hover</Button>
    </TooltipTrigger>
    <TooltipContent view="info" showArrow>
      <strong>Жирный</strong> и <em>курсив</em>
    </TooltipContent>
  </TooltipRoot>
</TooltipProvider>
```

### Тултип на disabled-кнопке

```tsx
<Tooltip content="Недоступно" view="muted">
  <span tabIndex={0}>
    <Button disabled>Нажать</Button>
  </span>
</Tooltip>
```

---

## Пропсы Tooltip (simple)

| Проп            | Тип           | По умолчанию | Описание                             |
| --------------- | ------------- | ------------ | ------------------------------------ |
| `content`       | `ReactNode`   | —            | Содержимое тултипа                   |
| `children`      | `ReactNode`   | —            | Триггер (должен принимать ref)       |
| `view`          | `TooltipView` | `'default'`  | Цветовой вариант                     |
| `side`          | `Side`        | `'top'`      | top / right / bottom / left          |
| `sideOffset`    | `number`      | `8`          | Отступ от триггера (px)              |
| `align`         | `Align`       | —            | start / center / end                 |
| `showArrow`     | `boolean`     | `false`      | Стрелка-указатель                    |
| `delayDuration` | `number`      | —            | Задержка перед показом (мс)          |
| `open`          | `boolean`     | —            | Контролируемое состояние             |
| `defaultOpen`   | `boolean`     | —            | Начальное состояние                  |
| `onOpenChange`  | `fn`          | —            | Колбек изменения состояния           |

## Пропсы TooltipContent (composable)

Расширяет Radix `Content` + добавляет:

| Проп        | Тип           | По умолчанию | Описание          |
| ----------- | ------------- | ------------ | ----------------- |
| `view`      | `TooltipView` | `'default'`  | Цветовой вариант  |
| `showArrow` | `boolean`     | `false`      | Стрелка           |

## Пропсы TooltipProvider

| Проп                | По умолчанию | Описание                               |
| ------------------- | ------------ | -------------------------------------- |
| `delayDuration`     | `200`        | Глобальная задержка (мс)               |
| `skipDelayDuration` | `100`        | Задержка при быстром переходе          |

---

## view — цвет

| view      | Фон              |
| --------- | ---------------- |
| `default` | slate-700, 90%   |
| `info`    | primary-600 blue |
| `success` | success-600      |
| `warning` | warning-600      |
| `danger`  | danger-600       |
| `muted`   | default-500      |

---

## Анимация

Контент анимируется через Radix data-state + Tailwind:
- `data-[state=delayed-open]` → `opacity-100 scale-100`
- `data-[state=closed]` → `opacity-0 scale-90`
- `origin-[--radix-tooltip-content-transform-origin]` — transform-origin от стороны триггера

---

## Экспорты

```ts
import {
  Tooltip,              // simple wrapper
  TooltipProvider,      // app root wrapper
  TooltipRoot,          // = Radix Root
  TooltipTrigger,       // = Radix Trigger
  TooltipContent,       // styled content + arrow
  tooltipContent,       // tv() config
  tooltipArrow,         // tv() arrow config
} from 'vibe-ui-kit'

import type { TooltipProps, TooltipView } from 'vibe-ui-kit'
```
