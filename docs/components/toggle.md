# Toggle

Кнопка-переключатель с двумя состояниями (on/off). Построена на Radix UI Toggle. Поддерживает варианты цвета (`variant`), режимы отображения (`mode`) и размеры.

---

## Использование

```tsx
import { Toggle } from 'vibe-ui-kit'

// Базовое
<Toggle>Жирный</Toggle>

// С вариантом и режимом
<Toggle variant="primary" mode="solid">Активно</Toggle>
<Toggle variant="danger" mode="outline">Удалить</Toggle>
<Toggle variant="success" mode="ghost">Одобрить</Toggle>

// Управляемое
<Toggle pressed={bold} onPressedChange={setBold}>
  B
</Toggle>

// Размеры
<Toggle size="sm">Маленький</Toggle>
<Toggle size="xl">Большой</Toggle>

// Disabled
<Toggle disabled>Заблокировано</Toggle>
```

---

## Пропсы

| Проп              | Тип             | По умолчанию | Описание                                |
| ----------------- | --------------- | ------------ | --------------------------------------- |
| `variant`         | `ToggleVariant` | `'default'`  | Цвет                                    |
| `mode`            | `ToggleMode`    | `'outline'`  | Режим отображения                       |
| `size`            | `ToggleSize`    | `'md'`       | Размер                                  |
| `pressed`         | `boolean`       | —            | Управляемое состояние нажатия           |
| `defaultPressed`  | `boolean`       | —            | Начальное состояние (неуправляемый)     |
| `onPressedChange` | `(pressed: boolean) => void` | — | Колбэк изменения состояния |
| `disabled`        | `boolean`       | `false`      | Отключает элемент                       |
| `className`       | `string`        | —            | Дополнительные CSS-классы               |
| `children`        | `ReactNode`     | —            | Содержимое                              |

---

## variant — цвет

| variant     | Использование                       |
| ----------- | ----------------------------------- |
| `default`   | Нейтральный                         |
| `primary`   | Основной акцент                     |
| `secondary` | Второстепенный                      |
| `success`   | Успех, подтверждение                |
| `warning`   | Предупреждение                      |
| `danger`    | Опасное / деструктивное             |
| `info`      | Информационный                      |
| `light`     | Минимальный вес                     |
| `dark`      | Тёмный контрастный                  |
| `muted`     | Приглушённый                        |

---

## mode — режим

| mode      | Описание                                                  |
| --------- | --------------------------------------------------------- |
| `solid`   | Залитый фон в исходном состоянии, темнее при on           |
| `outline` | Прозрачный фон, цветная рамка; при on — заливка цветом    |
| `ghost`   | Прозрачный без рамки; при on — светлая заливка            |

---

## size

| size | Высота | Текст   |
| ---- | ------ | ------- |
| xs   | h-8    | text-xs |
| sm   | h-9    | text-sm |
| md   | h-10   | text-md |
| lg   | h-11   | text-lg |
| xl   | h-12   | text-xl |

---

## Иконки

```tsx
// иконки как children — оборачивать в span с data-icon="true"
<Toggle>
  <span data-icon="true"><BoldIcon /></span>
</Toggle>
```

CSS `[&_[data-icon]]:w-4 [&_[data-icon]]:h-4` задаёт размер автоматически.

---

## Экспорты

```ts
import { Toggle, toggle } from 'vibe-ui-kit'
import type { ToggleProps, ToggleVariant, ToggleMode, ToggleSize } from 'vibe-ui-kit'
```

`toggle` — экспортированный `tv()`-конфиг для расширения.

---

## Смотрите также

- [toggle-group.md](toggle-group.md) — группа переключателей
- [../props.md](../props.md) — variant, mode, size
- [../colors.md](../colors.md) — цветовая палитра
- `src/components/ui/Toggle/Toggle.tsx` — реализация
