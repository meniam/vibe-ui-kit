# Breadcrumb

Навигационная цепочка («хлебные крошки») с поддержкой кастомного разделителя и свёртывания через многоточие. Рендерится как `<nav aria-label="breadcrumb">`.

---

## Использование

```tsx
import {
  BreadcrumbRoot,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from 'vibe-ui-kit'

// Базовое
<BreadcrumbRoot>
  <BreadcrumbList>
    <BreadcrumbItem>
      <BreadcrumbLink href="/">Главная</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbLink href="/settings">Настройки</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbPage>Профиль</BreadcrumbPage>
    </BreadcrumbItem>
  </BreadcrumbList>
</BreadcrumbRoot>

// Кастомный разделитель
<BreadcrumbSeparator>/</BreadcrumbSeparator>

// Свёртывание длинных цепочек через многоточие
import { BreadcrumbEllipsis } from 'vibe-ui-kit'

<BreadcrumbRoot>
  <BreadcrumbList>
    <BreadcrumbItem>
      <BreadcrumbLink href="/">Главная</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbEllipsis />
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbPage>Текущая страница</BreadcrumbPage>
    </BreadcrumbItem>
  </BreadcrumbList>
</BreadcrumbRoot>
```

---

## Пропсы

### BreadcrumbRoot

Рендерится как `<nav>`. Автоматически добавляет `aria-label="breadcrumb"`.

| Проп        | Тип      | Описание                  |
| ----------- | -------- | ------------------------- |
| `className` | `string` | Дополнительные CSS-классы |

### BreadcrumbList

Рендерится как `<ol>`.

| Проп        | Тип      | Описание                  |
| ----------- | -------- | ------------------------- |
| `className` | `string` | Дополнительные CSS-классы |

### BreadcrumbItem

Рендерится как `<li>`.

| Проп        | Тип      | Описание                  |
| ----------- | -------- | ------------------------- |
| `className` | `string` | Дополнительные CSS-классы |

### BreadcrumbLink

Рендерится как `<a>`. Принимает все стандартные anchor-пропсы.

| Проп        | Тип      | Описание                   |
| ----------- | -------- | -------------------------- |
| `href`      | `string` | URL ссылки                 |
| `className` | `string` | Дополнительные CSS-классы  |

### BreadcrumbPage

Рендерится как `<span>` с `role="link"`, `aria-current="page"`, `aria-disabled="true"`. Обозначает текущую страницу.

| Проп        | Тип      | Описание                  |
| ----------- | -------- | ------------------------- |
| `className` | `string` | Дополнительные CSS-классы |

### BreadcrumbSeparator

Рендерится как `<li>` с `role="presentation"`, `aria-hidden="true"`. По умолчанию — стрелка-шеврон (`›`).

| Проп        | Тип         | По умолчанию | Описание                          |
| ----------- | ----------- | ------------ | --------------------------------- |
| `children`  | `ReactNode` | `<ChevronRightIcon />` | Кастомный разделитель |
| `className` | `string`    | —            | Дополнительные CSS-классы         |

### BreadcrumbEllipsis

Рендерится как `<li>` с многоточием (`…`) и скрытым текстом `Больше страниц` для скринридеров.

| Проп        | Тип      | Описание                  |
| ----------- | -------- | ------------------------- |
| `className` | `string` | Дополнительные CSS-классы |

---

## Экспорты

```ts
import {
  BreadcrumbRoot,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
} from 'vibe-ui-kit'

import type {
  BreadcrumbRootProps,
  BreadcrumbListProps,
  BreadcrumbItemProps,
  BreadcrumbLinkProps,
  BreadcrumbPageProps,
  BreadcrumbSeparatorProps,
  BreadcrumbEllipsisProps,
} from 'vibe-ui-kit'

// tv()-конфиги для расширения
import {
  breadcrumbRoot,
  breadcrumbList,
  breadcrumbItem,
  breadcrumbLink,
  breadcrumbPage,
  breadcrumbSeparator,
  breadcrumbEllipsis,
} from 'vibe-ui-kit'
```

---

## Смотрите также

- [../props.md](../props.md) — variant, mode, size, disabled, icons
- `src/components/ui/Breadcrumb/Breadcrumb.tsx` — реализация
