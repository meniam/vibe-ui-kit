# AspectRatio

Тонкая обёртка над `@radix-ui/react-aspect-ratio`. Фиксирует соотношение сторон контейнера — потомки растягиваются в заданные пропорции вне зависимости от ширины.

---

## Использование

```tsx
import { AspectRatio } from 'vibe-ui-kit'

// Видео 16:9
<div className="w-80">
  <AspectRatio ratio={16 / 9} className="overflow-hidden rounded-md bg-default-100">
    <img src="/photo.jpg" alt="Фото" className="object-cover w-full h-full" />
  </AspectRatio>
</div>

// Квадратный аватар
<div className="w-16">
  <AspectRatio ratio={1} className="overflow-hidden rounded-full">
    <img src="/avatar.jpg" alt="Аватар" className="object-cover w-full h-full" />
  </AspectRatio>
</div>

// Карточка 4:3
<AspectRatio ratio={4 / 3} className="rounded-lg bg-primary-100">
  <div className="flex h-full items-center justify-center">Контент</div>
</AspectRatio>
```

---

## Пропсы

| Проп        | Тип      | По умолчанию | Описание                                    |
| ----------- | -------- | ------------ | ------------------------------------------- |
| `ratio`     | `number` | `1`          | Соотношение сторон (ширина / высота)        |
| `className` | `string` | —            | CSS-классы на корневом элементе             |
| `children`  | `ReactNode` | —         | Содержимое (растягивается на весь контейнер)|

Принимает все стандартные HTML-атрибуты `<div>`.

---

## Типовые соотношения

| ratio          | Применение                   |
| -------------- | ---------------------------- |
| `16 / 9`       | Видео, баннеры               |
| `4 / 3`        | Фото, карточки               |
| `1`            | Аватары, квадратные превью   |
| `21 / 9`       | Широкоформатные баннеры      |
| `2 / 3`        | Обложки книг, постеры        |

---

## Экспорты

```ts
import { AspectRatio } from 'vibe-ui-kit'
import type { AspectRatioProps } from 'vibe-ui-kit'

// tv()-конфиг
import { aspectRatio } from 'vibe-ui-kit'
```

---

## Смотрите также

- `src/components/ui/AspectRatio/AspectRatio.tsx` — реализация
