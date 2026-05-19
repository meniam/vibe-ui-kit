# Popover

Всплывающая панель по клику. Обертка над [@radix-ui/react-popover](https://www.radix-ui.com/docs/primitives/components/popover).

## Import

```tsx
import {
  PopoverRoot,
  PopoverTrigger,
  PopoverContent,
  PopoverClose,
  PopoverAnchor,
} from 'vibe-ui-kit'
```

## Usage

```tsx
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
```

## Props

**PopoverContent:**

| Проп | Тип | По умолчанию | Описание |
|------|-----|--------------|----------|
| `side` | `'top' \| 'right' \| 'bottom' \| 'left'` | `'bottom'` | Сторона появления |
| `align` | `'start' \| 'center' \| 'end'` | `'center'` | Выравнивание относительно триггера |
| `sideOffset` | `number` | `4` | Отступ от триггера (px) |
| `className` | `string` | — | Дополнительные CSS-классы |

Остальные пропсы — из Radix: `onOpenAutoFocus`, `onCloseAutoFocus`, `onInteractOutside` и др.

## Examples

**Позиционирование слева:**

```tsx
<PopoverContent side="left" align="start" sideOffset={8}>
  <p>Контент слева</p>
</PopoverContent>
```

**С якорем (открытие относительно другого элемента):**

```tsx
<PopoverRoot>
  <PopoverAnchor asChild>
    <div className="p-4 bg-gray-100">Якорь</div>
  </PopoverAnchor>
  <PopoverTrigger asChild>
    <Button>Открыть</Button>
  </PopoverTrigger>
  <PopoverContent>Панель привязана к якорю</PopoverContent>
</PopoverRoot>
```

Анимация: `fade-in/out`, `zoom-in/out-95`, `slide-in-from-*` — через data-атрибуты Radix.
