# Pagination

Набор компонентов для постраничной навигации: корневой контейнер, ссылки, кнопки «Назад»/«Далее» и многоточие.

---

## Использование

```tsx
import {
  PaginationRoot,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
} from 'vibe-ui-kit'

// Базовое
<PaginationRoot>
  <PaginationContent>
    <PaginationItem>
      <PaginationPrevious href="/page/1" />
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="/page/1">1</PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="/page/2" isActive>2</PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="/page/3">3</PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationEllipsis />
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="/page/10">10</PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationNext href="/page/3" />
    </PaginationItem>
  </PaginationContent>
</PaginationRoot>

// С вариантом primary и размером sm
<PaginationRoot>
  <PaginationContent>
    <PaginationItem>
      <PaginationLink href="/page/1" variant="primary" size="sm">1</PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="/page/2" variant="primary" size="sm" isActive>2</PaginationLink>
    </PaginationItem>
  </PaginationContent>
</PaginationRoot>

// Кастомный лейбл для кнопок навигации
<PaginationPrevious href="/page/1" label="Предыдущая" />
<PaginationNext href="/page/3" label="Следующая" />
```

---

## Пропсы

### PaginationRoot

Рендерит `<nav aria-label="pagination">`. Принимает все стандартные `nav`-пропсы.

| Проп        | Тип      | По умолчанию | Описание             |
| ----------- | -------- | ------------ | -------------------- |
| `className` | `string` | —            | Дополнительные классы |

### PaginationContent

Рендерит `<ul>` с горизонтальным flex-рядом элементов.

| Проп        | Тип      | По умолчанию | Описание             |
| ----------- | -------- | ------------ | -------------------- |
| `className` | `string` | —            | Дополнительные классы |

### PaginationItem

Обёртка `<li>` для одного элемента пагинации.

### PaginationLink

Рендерит `<a>` — ссылка на страницу.

| Проп        | Тип                | По умолчанию | Описание                     |
| ----------- | ------------------ | ------------ | ---------------------------- |
| `isActive`  | `boolean`          | `false`      | Выделяет текущую страницу    |
| `variant`   | `PaginationVariant`| `'default'`  | Цветовая схема               |
| `size`      | `PaginationSize`   | `'md'`       | Размер элемента              |
| `className` | `string`           | —            | Дополнительные классы        |

### PaginationPrevious / PaginationNext

Расширяют `PaginationLink` иконкой шеврона и aria-label.

| Проп        | Тип      | По умолчанию | Описание              |
| ----------- | -------- | ------------ | --------------------- |
| `label`     | `string` | `'Назад'` / `'Далее'` | Текст кнопки |

### PaginationEllipsis

Декоративный разделитель `…` (`aria-hidden="true"`).

---

## variant

| variant   | Описание                                            |
| --------- | --------------------------------------------------- |
| `default` | Нейтральная схема, активная страница — тёмная заливка |
| `primary` | Акцентная схема, активная страница — primary-600     |

---

## size

| size | Высота | Минимальная ширина |
| ---- | ------ | ------------------ |
| xs   | h-7    | min-w-7            |
| sm   | h-8    | min-w-8            |
| md   | h-9    | min-w-9            |
| lg   | h-10   | min-w-10           |
| xl   | h-11   | min-w-11           |

---

## Экспорты

```ts
import {
  PaginationRoot,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
  paginationRoot,
  paginationContent,
  paginationLink,
  paginationEllipsis,
} from 'vibe-ui-kit'
import type {
  PaginationRootProps,
  PaginationContentProps,
  PaginationItemProps,
  PaginationLinkProps,
  PaginationPreviousProps,
  PaginationNextProps,
  PaginationEllipsisProps,
  PaginationVariant,
  PaginationSize,
} from 'vibe-ui-kit'
```

---

## Смотрите также

- [../props.md](../props.md) — variant, size
- [../colors.md](../colors.md) — цветовая палитра
- `src/components/ui/Pagination/Pagination.tsx` — реализация
