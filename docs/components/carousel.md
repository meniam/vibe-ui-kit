# Carousel

Карусель на основе `embla-carousel-react`. Составной компонент: корень, контент, слайды и кнопки навигации. Поддерживает горизонтальную и вертикальную ориентацию, передачу Embla-опций и доступ к API через `setApi`.

---

## Использование

```tsx
import {
  CarouselRoot,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from 'vibe-ui-kit'

// Базовая карусель
<CarouselRoot className="w-full max-w-xs mx-auto">
  <CarouselContent>
    {items.map((item) => (
      <CarouselItem key={item.id}>
        <div className="flex h-40 items-center justify-center rounded-lg bg-default-100">
          {item.content}
        </div>
      </CarouselItem>
    ))}
  </CarouselContent>
  <CarouselPrevious />
  <CarouselNext />
</CarouselRoot>

// Несколько слайдов в ряд
<CarouselRoot opts={{ align: 'start' }}>
  <CarouselContent>
    {items.map((item) => (
      <CarouselItem key={item.id} className="basis-1/3">
        <div className="h-24 rounded-lg bg-primary-100">{item.content}</div>
      </CarouselItem>
    ))}
  </CarouselContent>
  <CarouselPrevious />
  <CarouselNext />
</CarouselRoot>

// Доступ к Embla API
const [api, setApi] = React.useState<CarouselApi>()

<CarouselRoot setApi={setApi}>
  ...
</CarouselRoot>
```

---

## Компоненты

| Компонент          | Описание                                                        |
| ------------------ | --------------------------------------------------------------- |
| `CarouselRoot`     | Корень — контекст, состояние, Embla-инстанс                    |
| `CarouselContent`  | Обёртка списка слайдов (`overflow-hidden` + flex)              |
| `CarouselItem`     | Один слайд (`basis-full`, `role="group"`)                       |
| `CarouselPrevious` | Кнопка «Предыдущий слайд», `disabled` при невозможности прокрутки |
| `CarouselNext`     | Кнопка «Следующий слайд», `disabled` при невозможности прокрутки |

---

## Пропсы CarouselRoot

| Проп          | Тип                     | По умолчанию   | Описание                                   |
| ------------- | ----------------------- | -------------- | ------------------------------------------ |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Ось прокрутки                     |
| `opts`        | `EmblaOptionsType`      | —              | Опции Embla (align, loop, dragFree и др.)  |
| `setApi`      | `(api: CarouselApi) => void` | —         | Колбэк для получения Embla API             |
| `className`   | `string`                | —              | CSS-классы на корневом `<div>`             |
| `children`    | `ReactNode`             | —              | Содержимое                                 |

---

## orientation

| orientation  | Прокрутка      | Позиция кнопок              |
| ------------ | -------------- | --------------------------- |
| `horizontal` | По оси X       | Слева `-left-12` / справа `-right-12` |
| `vertical`   | По оси Y       | Сверху `-top-12` / снизу `-bottom-12` |

---

## useCarousel

Хук для доступа к контексту карусели внутри дочерних компонентов:

```tsx
import { useCarousel } from 'vibe-ui-kit'

function CustomControls() {
  const { scrollPrev, scrollNext, canScrollPrev, canScrollNext } = useCarousel()
  return (
    <>
      <button onClick={scrollPrev} disabled={!canScrollPrev}>←</button>
      <button onClick={scrollNext} disabled={!canScrollNext}>→</button>
    </>
  )
}
```

| Поле           | Тип        | Описание                          |
| -------------- | ---------- | --------------------------------- |
| `carouselRef`  | `ref`      | Ref для контейнера Embla          |
| `api`          | `CarouselApi` | Embla API (после монтирования) |
| `orientation`  | `string`   | Текущая ориентация                |
| `canScrollPrev`| `boolean`  | Можно прокрутить назад            |
| `canScrollNext`| `boolean`  | Можно прокрутить вперёд           |
| `scrollPrev`   | `() => void` | Прокрутить назад                |
| `scrollNext`   | `() => void` | Прокрутить вперёд               |

---

## Экспорты

```ts
import {
  CarouselRoot,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  useCarousel,
} from 'vibe-ui-kit'

import type {
  CarouselRootProps,
  CarouselContentProps,
  CarouselItemProps,
  CarouselPreviousProps,
  CarouselNextProps,
  CarouselApi,
} from 'vibe-ui-kit'

// tv()-конфиги
import { carouselRoot, carouselContent, carouselItem, carouselButton } from 'vibe-ui-kit'
```

---

## Смотрите также

- `src/components/ui/Carousel/Carousel.tsx` — реализация
- [Embla Carousel docs](https://www.embla-carousel.com/api/options/) — полный список опций `opts`
