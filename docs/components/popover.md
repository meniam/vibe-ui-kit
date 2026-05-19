# Popover

Всплывающая панель, открывающаяся по клику на триггер. Основана на [@radix-ui/react-popover](https://www.radix-ui.com/docs/primitives/components/popover).

---

## Использование

```tsx
import {
  PopoverRoot,
  PopoverTrigger,
  PopoverContent,
  PopoverClose,
} from 'vibe-ui-kit'
import { Button } from 'vibe-ui-kit'

// Базовое
<PopoverRoot>
  <PopoverTrigger asChild>
    <Button mode="outline">Настройки</Button>
  </PopoverTrigger>
  <PopoverContent>
    <p className="text-sm">Содержимое поповера</p>
    <PopoverClose asChild>
      <Button size="sm" mode="ghost">Закрыть</Button>
    </PopoverClose>
  </PopoverContent>
</PopoverRoot>

// Позиционирование
<PopoverContent side="left" align="start" sideOffset={8}>
  ...
</PopoverContent>

// С якорем (anchor)
<PopoverRoot>
  <PopoverAnchor asChild>
    <div>Якорь</div>
  </PopoverAnchor>
  <PopoverTrigger asChild>
    <Button>Открыть</Button>
  </PopoverTrigger>
  <PopoverContent>...</PopoverContent>
</PopoverRoot>
```

---

## Компоненты

| Компонент        | Описание                                                   |
| ---------------- | ---------------------------------------------------------- |
| `PopoverRoot`    | Корневой контейнер (Radix `Popover.Root`)                  |
| `PopoverTrigger` | Триггер открытия (Radix `Popover.Trigger`)                 |
| `PopoverClose`   | Кнопка закрытия (Radix `Popover.Close`)                    |
| `PopoverAnchor`  | Якорь позиционирования (Radix `Popover.Anchor`)            |
| `PopoverContent` | Содержимое панели — рендерится через портал с анимацией    |

---

## Пропсы PopoverContent

| Проп         | Тип                                       | По умолчанию | Описание                             |
| ------------ | ----------------------------------------- | ------------ | ------------------------------------ |
| `align`      | `'start' \| 'center' \| 'end'`           | `'center'`   | Выравнивание относительно триггера   |
| `sideOffset` | `number`                                  | `4`          | Отступ от триггера в пикселях        |
| `side`       | `'top' \| 'right' \| 'bottom' \| 'left'` | `'bottom'`   | Сторона появления                    |
| `className`  | `string`                                  | —            | Дополнительные CSS-классы            |
| `children`   | `ReactNode`                               | —            | Содержимое панели                    |

Полный список пропсов — Radix `Popover.Content` (`onOpenAutoFocus`, `onCloseAutoFocus`, `onInteractOutside` и др.).

---

## Анимация

Панель анимируется через data-атрибуты Radix: `fade-in/out`, `zoom-in/out-95`, `slide-in-from-*` в зависимости от стороны появления.

---

## Экспорты

```ts
import {
  PopoverRoot,
  PopoverTrigger,
  PopoverClose,
  PopoverAnchor,
  PopoverContent,
} from 'vibe-ui-kit'
import type { PopoverContentProps } from 'vibe-ui-kit'
```

`popoverContent` — экспортированный `tv()`-конфиг:

```ts
import { popoverContent } from 'vibe-ui-kit'
```

---

## Смотрите также

- [hover-card.md](hover-card.md) — карточка при наведении (без клика)
- [../props.md](../props.md) — общие соглашения пропсов
- `src/components/ui/Popover/Popover.tsx` — реализация
