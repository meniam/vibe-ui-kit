# Switch

Переключатель вкл/выкл на базе Radix UI Switch. Поддерживает семантические варианты цвета и пять размеров. Полностью доступен: управление с клавиатуры, ARIA-атрибуты.

---

## Использование

```tsx
import { Switch } from 'vibe-ui-kit'

// Базовый (управляемый)
const [enabled, setEnabled] = React.useState(false)
<Switch checked={enabled} onCheckedChange={setEnabled} />

// Цвет и размер
<Switch variant="success" size="lg" />
<Switch variant="danger" size="sm" />

// Неуправляемый с дефолтом
<Switch defaultChecked />

// Disabled
<Switch disabled />
<Switch checked disabled />

// С id для <label>
<label htmlFor="notifications">Уведомления</label>
<Switch id="notifications" checked={enabled} onCheckedChange={setEnabled} />
```

---

## Пропсы

Принимает все пропсы Radix `Switch.Root` (кроме `asChild`), плюс:

| Проп              | Тип             | По умолчанию | Описание                              |
| ----------------- | --------------- | ------------ | ------------------------------------- |
| `variant`         | `SwitchVariant` | `'primary'`  | Цвет активного состояния              |
| `size`            | `SwitchSize`    | `'md'`       | Размер переключателя                  |
| `checked`         | `boolean`       | —            | Управляемое состояние                 |
| `defaultChecked`  | `boolean`       | —            | Начальное состояние (неуправляемый)   |
| `onCheckedChange` | `(v: boolean) => void` | —   | Коллбэк изменения                     |
| `disabled`        | `boolean`       | —            | Отключает переключатель               |
| `name`            | `string`        | —            | Имя поля для форм                     |
| `value`           | `string`        | `'on'`       | Значение в форме                      |
| `className`       | `string`        | —            | Дополнительные CSS-классы             |

---

## variant — цвет активного состояния

| variant   | Цвет фона (checked)         |
| --------- | --------------------------- |
| `default` | `bg-default-800`            |
| `primary` | `bg-primary-600`            |
| `success` | `bg-success-600`            |
| `warning` | `bg-warning-500`            |
| `danger`  | `bg-danger-600`             |

В неактивном состоянии фон всегда `bg-default-300`.

---

## size

| size | Размер трека | Размер ползунка |
| ---- | ------------ | --------------- |
| `xs` | 20×12 px     | 8×8 px          |
| `sm` | 28×16 px     | 12×12 px        |
| `md` | 36×20 px     | 16×16 px        |
| `lg` | 44×24 px     | 20×20 px        |
| `xl` | 56×28 px     | 24×24 px        |

---

## Экспорты

```ts
import { Switch } from 'vibe-ui-kit'
import type { SwitchProps, SwitchVariant, SwitchSize } from 'vibe-ui-kit'

// tv()-конфиги для расширения
import { switchRoot, switchThumb } from 'vibe-ui-kit'
```

---

## Смотрите также

- [../props.md](../props.md) — variant, mode, size, disabled, icons
- [../colors.md](../colors.md) — цветовая палитра
- `src/components/ui/Switch/Switch.tsx` — реализация
