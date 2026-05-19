# ToggleGroup

Группа связанных переключателей с единым стилем. Построена на Radix UI Toggle Group. Поддерживает режимы `single` (одиночный выбор) и `multiple` (множественный), а также горизонтальную и вертикальную ориентацию.

---

## Использование

```tsx
import { ToggleGroupRoot, ToggleGroupItem } from 'vibe-ui-kit'

// Одиночный выбор (как radio)
<ToggleGroupRoot type="single" value={align} onValueChange={setAlign}>
  <ToggleGroupItem value="left">По левому краю</ToggleGroupItem>
  <ToggleGroupItem value="center">По центру</ToggleGroupItem>
  <ToggleGroupItem value="right">По правому краю</ToggleGroupItem>
</ToggleGroupRoot>

// Множественный выбор (как checkbox)
<ToggleGroupRoot type="multiple" value={formats} onValueChange={setFormats}>
  <ToggleGroupItem value="bold">Жирный</ToggleGroupItem>
  <ToggleGroupItem value="italic">Курсив</ToggleGroupItem>
  <ToggleGroupItem value="underline">Подчёркнутый</ToggleGroupItem>
</ToggleGroupRoot>

// Вертикальная ориентация
<ToggleGroupRoot type="single" orientation="vertical" size="sm">
  <ToggleGroupItem value="a">Вариант A</ToggleGroupItem>
  <ToggleGroupItem value="b">Вариант B</ToggleGroupItem>
</ToggleGroupRoot>

// Переопределение размера отдельного элемента
<ToggleGroupRoot type="single" size="md">
  <ToggleGroupItem value="x" size="sm">Маленький</ToggleGroupItem>
  <ToggleGroupItem value="y">Стандартный</ToggleGroupItem>
</ToggleGroupRoot>
```

---

## Пропсы

### ToggleGroupRoot

| Проп          | Тип                        | По умолчанию   | Описание                               |
| ------------- | -------------------------- | -------------- | -------------------------------------- |
| `type`        | `'single' \| 'multiple'`  | —              | Обязательно: режим выбора              |
| `size`        | `ToggleGroupSize`          | `'md'`         | Размер для всех элементов группы       |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Направление группы                  |
| `value`       | `string \| string[]`       | —              | Управляемое значение                   |
| `onValueChange` | `(value) => void`        | —              | Колбэк изменения выбора                |
| `disabled`    | `boolean`                  | `false`        | Отключает всю группу                   |
| `className`   | `string`                   | —              | Дополнительные CSS-классы              |

### ToggleGroupItem

| Проп        | Тип               | По умолчанию       | Описание                                  |
| ----------- | ----------------- | ------------------ | ----------------------------------------- |
| `value`     | `string`          | —                  | Обязательно: значение элемента            |
| `size`      | `ToggleGroupSize` | из контекста группы | Переопределяет размер конкретного элемента |
| `disabled`  | `boolean`         | `false`            | Отключает конкретный элемент              |
| `className` | `string`          | —                  | Дополнительные CSS-классы                 |
| `children`  | `ReactNode`       | —                  | Содержимое элемента                       |

---

## size

| size | Высота | Текст   |
| ---- | ------ | ------- |
| xs   | h-7    | text-xs |
| sm   | h-8    | text-sm |
| md   | h-9    | text-md |
| lg   | h-10   | text-lg |
| xl   | h-11   | text-xl |

> Высота элементов ToggleGroup на 1 шаг меньше, чем у Button/Toggle того же size — учитывайте при выравнивании.

---

## Внешний вид

Корень группы (`ToggleGroupRoot`) рендерится как pill-контейнер: `bg-default-50`, `border-default-200`, внутренний padding `p-0.5`. Элементы имеют `rounded-sm`.

Состояния элементов:
- **не активен** — прозрачный фон, `text-default-600`, hover `bg-default-200`
- **активен** (`data-[state=on]`) — `bg-white`, `text-default-900`, `shadow-sm`

---

## Иконки

```tsx
<ToggleGroupItem value="bold">
  <span data-icon="true"><BoldIcon /></span>
</ToggleGroupItem>
```

CSS `[&_[data-icon]]:w-4 [&_[data-icon]]:h-4` задаёт размер автоматически.

---

## Экспорты

```ts
import { ToggleGroupRoot, ToggleGroupItem } from 'vibe-ui-kit'
import type { ToggleGroupRootProps, ToggleGroupItemProps, ToggleGroupSize } from 'vibe-ui-kit'
```

`toggleGroupRoot`, `toggleGroupItem` — `tv()`-конфиги для расширения.

---

## Смотрите также

- [toggle.md](toggle.md) — одиночный переключатель
- [../props.md](../props.md) — size
- `src/components/ui/ToggleGroup/ToggleGroup.tsx` — реализация
