# Badge

Компактный ярлык-метка с поддержкой вариантов цвета (`variant`), режимов отображения (`mode`) и размеров (`size`).

---

## Использование

```tsx
import { Badge } from 'vibe-ui-kit'

// Базовое
<Badge>Новый</Badge>
<Badge variant="success">Активен</Badge>
<Badge variant="danger">Ошибка</Badge>

// Режимы
<Badge variant="primary" mode="solid">Solid</Badge>
<Badge variant="primary" mode="outline">Outline</Badge>
<Badge variant="primary" mode="ghost">Ghost</Badge>

// Размеры
<Badge size="xs">xs</Badge>
<Badge size="sm">sm</Badge>
<Badge size="md">md</Badge>

// Комбинации
<Badge variant="warning" mode="outline" size="xs">Beta</Badge>
<Badge variant="danger" mode="solid" size="sm">Удалён</Badge>
<Badge variant="success" mode="ghost" size="md">Опубликован</Badge>
```

---

## Пропсы

| Проп        | Тип           | По умолчанию | Описание                                                    |
| ----------- | ------------- | ------------ | ----------------------------------------------------------- |
| `variant`   | `BadgeVariant`| `'default'`  | Цвет: default, primary, secondary, success, warning, danger, info, light, dark, muted |
| `mode`      | `BadgeMode`   | `'solid'`    | Режим: solid, outline, ghost                                |
| `size`      | `BadgeSize`   | `'sm'`       | Размер: xs, sm, md, lg, xl                                  |
| `className` | `string`      | —            | Дополнительные CSS-классы                                   |
| `children`  | `ReactNode`   | —            | Содержимое метки                                            |

---

## variant — цвет

| variant     | Использование                        |
| ----------- | ------------------------------------ |
| `default`   | Нейтральная метка                    |
| `primary`   | Акцент, важная категория             |
| `secondary` | Второстепенная метка                 |
| `success`   | Активен, опубликован, выполнено      |
| `warning`   | Требует внимания                     |
| `danger`    | Ошибка, удалён, критично             |
| `info`      | Информационная подсказка             |
| `light`     | Минимальный визуальный вес           |
| `dark`      | Тёмный контрастный акцент            |
| `muted`     | Приглушённая, второстепенная         |

---

## mode — режим

| mode      | Описание                                        |
| --------- | ----------------------------------------------- |
| `solid`   | Залитый фон цвета variant                       |
| `outline` | Прозрачный фон, цветная рамка                   |
| `ghost`   | Прозрачный фон и рамка, только цвет текста      |

---

## size

| size | Высота | Padding   | Текст    |
| ---- | ------ | --------- | -------- |
| xs   | h-4    | px-1.5    | text-xs  |
| sm   | h-5    | px-2      | text-sm  |
| md   | h-6    | px-2.5    | text-md  |
| lg   | h-6    | px-2.5    | text-lg  |
| xl   | h-6    | px-2.5    | text-xl  |

---

## Экспорты

```ts
import { Badge } from 'vibe-ui-kit'
import type { BadgeProps } from 'vibe-ui-kit'
import type { BadgeVariant, BadgeMode, BadgeSize } from 'vibe-ui-kit'

// tv()-конфиг для расширения
import { badge } from 'vibe-ui-kit'
```

---

## Смотрите также

- [../props.md](../props.md) — variant, mode, size, disabled, icons
- [../colors.md](../colors.md) — цветовая палитра
- `src/components/ui/Badge/Badge.tsx` — реализация
