# Card

Контейнер с закруглёнными углами, тенью и опциональными подкомпонентами для шапки, заголовка, описания, контента и футера.

---

## Использование

```tsx
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from 'vibe-ui-kit'

// Базовое
<Card>
  <CardContent>Содержимое</CardContent>
</Card>

// Полная структура
<Card variant="raised">
  <CardHeader>
    <CardTitle>Заголовок</CardTitle>
    <CardDescription>Вспомогательный текст</CardDescription>
  </CardHeader>
  <CardContent>
    <p>Основное содержимое карточки.</p>
  </CardContent>
  <CardFooter>
    <Button>Действие</Button>
  </CardFooter>
</Card>

// Без рамки и тени
<Card variant="ghost">
  <CardContent>Плоский вариант</CardContent>
</Card>
```

---

## Пропсы

### Card

| Проп        | Тип           | По умолчанию | Описание                    |
| ----------- | ------------- | ------------ | --------------------------- |
| `variant`   | `CardVariant` | `'default'`  | Стиль карточки              |
| `className` | `string`      | —            | Дополнительные CSS-классы   |
| `children`  | `ReactNode`   | —            | Содержимое                  |

Принимает все стандартные `HTMLDivElement` атрибуты.

### CardHeader, CardContent, CardFooter, CardTitle, CardDescription

Все подкомпоненты принимают `className` и стандартные атрибуты соответствующего HTML-элемента (`div` или `h3`/`p`).

---

## variant

| variant   | Описание                                      |
| --------- | --------------------------------------------- |
| `default` | Рамка `border-default-200`, лёгкая тень `sm`  |
| `ghost`   | Без рамки и тени                              |
| `raised`  | Рамка `border-default-200`, тень `md`         |

---

## Подкомпоненты

| Компонент          | HTML-элемент | Стили                                         |
| ------------------ | ------------ | --------------------------------------------- |
| `CardHeader`       | `div`        | `flex flex-col gap-1.5 p-6`                   |
| `CardTitle`        | `h3`         | `text-base font-semibold leading-none`        |
| `CardDescription`  | `p`          | `text-sm text-default-500`                    |
| `CardContent`      | `div`        | `p-6 pt-0`                                    |
| `CardFooter`       | `div`        | `flex items-center p-6 pt-0`                  |

---

## Экспорты

```ts
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from 'vibe-ui-kit'
import type { CardProps, CardVariant } from 'vibe-ui-kit'

// tv()-конфиги для расширения
import { card, cardHeader, cardTitle, cardDescription, cardContent, cardFooter } from 'vibe-ui-kit'
```

---

## Смотрите также

- [../props.md](../props.md) — variant, mode, size, disabled, icons
- [../colors.md](../colors.md) — цветовая палитра
- `src/components/ui/Card/Card.tsx` — реализация
