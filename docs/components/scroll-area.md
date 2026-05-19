# ScrollArea

Область прокрутки с кастомным скроллбаром на базе `@radix-ui/react-scroll-area`. Предоставляет удобный компонент-обёртку `ScrollArea` и набор примитивов для полного контроля.

---

## Использование

```tsx
import { ScrollArea } from 'vibe-ui-kit'

// Вертикальная прокрутка (по умолчанию)
<ScrollArea className="h-64 w-full">
  <div className="p-4">
    {items.map(item => <div key={item.id}>{item.text}</div>)}
  </div>
</ScrollArea>

// Горизонтальная прокрутка
<ScrollArea orientation="horizontal" className="w-full">
  <div className="flex gap-4 p-4">
    {cards.map(card => <Card key={card.id} {...card} />)}
  </div>
</ScrollArea>

// Обе оси
<ScrollArea orientation="both" className="h-64 w-96">
  <div className="w-[600px] p-4">...</div>
</ScrollArea>

// Кастомный класс на viewport
<ScrollArea className="h-80" viewportClassName="p-4">
  <LongList />
</ScrollArea>
```

### Примитивы (полный контроль)

```tsx
import {
  ScrollAreaRoot,
  ScrollAreaViewport,
  ScrollAreaScrollbar,
  ScrollAreaThumb,
  ScrollAreaCorner,
} from 'vibe-ui-kit'

<ScrollAreaRoot className="h-64 w-full">
  <ScrollAreaViewport>
    {children}
  </ScrollAreaViewport>
  <ScrollAreaScrollbar orientation="vertical">
    <ScrollAreaThumb />
  </ScrollAreaScrollbar>
  <ScrollAreaScrollbar orientation="horizontal">
    <ScrollAreaThumb />
  </ScrollAreaScrollbar>
  <ScrollAreaCorner />
</ScrollAreaRoot>
```

---

## Пропсы

### ScrollArea (обёртка)

| Проп                | Тип                                      | По умолчанию | Описание                                        |
| ------------------- | ---------------------------------------- | ------------ | ----------------------------------------------- |
| `orientation`       | `'vertical' \| 'horizontal' \| 'both'`   | `'vertical'` | Какие скроллбары показывать                     |
| `viewportClassName` | `string`                                 | —            | Дополнительные классы на внутренний viewport    |
| `className`         | `string`                                 | —            | Дополнительные классы на корневой элемент       |
| `children`          | `ReactNode`                              | —            | Прокручиваемый контент                          |

### ScrollAreaScrollbar

| Проп          | Тип                          | По умолчанию | Описание              |
| ------------- | ---------------------------- | ------------ | --------------------- |
| `orientation` | `'vertical' \| 'horizontal'` | `'vertical'` | Ось скроллбара        |
| `className`   | `string`                     | —            | Дополнительные классы |

### ScrollAreaRoot, ScrollAreaViewport, ScrollAreaThumb

Принимают все стандартные пропсы соответствующих Radix-примитивов плюс `className`.

---

## Экспорты

```ts
import {
  ScrollArea,
  ScrollAreaRoot,
  ScrollAreaViewport,
  ScrollAreaScrollbar,
  ScrollAreaThumb,
  ScrollAreaCorner,
  scrollAreaRoot,
  scrollAreaViewport,
  scrollAreaScrollbar,
  scrollAreaThumb,
} from 'vibe-ui-kit'
import type {
  ScrollAreaProps,
  ScrollAreaRootProps,
  ScrollAreaViewportProps,
  ScrollAreaScrollbarProps,
  ScrollAreaThumbProps,
} from 'vibe-ui-kit'
```

`scrollAreaRoot`, `scrollAreaViewport`, `scrollAreaScrollbar`, `scrollAreaThumb` — `tv()`-конфиги для расширения стилей.

---

## Смотрите также

- `src/components/ui/ScrollArea/ScrollArea.tsx` — реализация
- [@radix-ui/react-scroll-area](https://www.radix-ui.com/primitives/docs/components/scroll-area) — документация примитива
