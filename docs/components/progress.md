# Progress

Полоса прогресса с семантической разметкой `role="progressbar"`. Поддерживает варианты цвета и размеры.

---

## Использование

```tsx
import { Progress } from 'vibe-ui-kit'

// Базовое
<Progress value={60} />

// Варианты цвета
<Progress value={80} variant="success" />
<Progress value={45} variant="warning" />
<Progress value={20} variant="danger" />
<Progress value={70} variant="default" />

// Размеры
<Progress value={50} size="xs" />
<Progress value={50} size="lg" />

// Кастомный max
<Progress value={3} max={10} variant="primary" />
```

---

## Пропсы

| Проп        | Тип               | По умолчанию | Описание                                |
| ----------- | ----------------- | ------------ | --------------------------------------- |
| `value`     | `number`          | `0`          | Текущее значение                        |
| `max`       | `number`          | `100`        | Максимальное значение                   |
| `variant`   | `ProgressVariant` | `'primary'`  | Цвет индикатора                         |
| `size`      | `ProgressSize`    | `'md'`       | Высота полосы                           |
| `className` | `string`          | —            | Дополнительные классы на корневом элементе |

---

## variant — цвет индикатора

| variant   | Цвет             |
| --------- | ---------------- |
| `default` | default-800      |
| `primary` | primary-600      |
| `success` | success-600      |
| `warning` | warning-500      |
| `danger`  | danger-600       |

---

## size — высота полосы

| size | Высота |
| ---- | ------ |
| xs   | h-1    |
| sm   | h-1.5  |
| md   | h-2.5  |
| lg   | h-4    |
| xl   | h-6    |

---

## Экспорты

```ts
import { Progress, progressRoot, progressIndicator } from 'vibe-ui-kit'
import type { ProgressProps, ProgressVariant, ProgressSize } from 'vibe-ui-kit'
```

`progressRoot` и `progressIndicator` — экспортированные `tv()`-конфиги для расширения.

---

## Смотрите также

- [../props.md](../props.md) — variant, size
- [../colors.md](../colors.md) — цветовая палитра
- `src/components/ui/Progress/Progress.tsx` — реализация
