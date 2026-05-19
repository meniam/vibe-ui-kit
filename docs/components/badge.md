# Badge

Компактная метка для статусов, категорий и счётчиков.

## Импорт

```tsx
import { Badge } from 'vibe-ui-kit'
```

## Базовое использование

```tsx
<Badge>New</Badge>
<Badge variant="success">Active</Badge>
<Badge variant="danger">Error</Badge>
<Badge variant="warning" mode="outline">Pending</Badge>
```

## Пропсы

| Prop | Тип | Default | Описание |
|------|-----|---------|----------|
| variant | `default` \| `primary` \| `secondary` \| `success` \| `warning` \| `danger` \| `info` \| `light` \| `dark` \| `muted` | `default` | Цветовая схема |
| mode | `solid` \| `outline` \| `ghost` | `solid` | Визуальный стиль |
| size | `xs` \| `sm` \| `md` \| `lg` \| `xl` | `sm` | Размер |

## Варианты цвета

```tsx
<Badge variant="default">Default</Badge>
<Badge variant="primary">Primary</Badge>
<Badge variant="secondary">Secondary</Badge>
<Badge variant="success">Success</Badge>
<Badge variant="warning">Warning</Badge>
<Badge variant="danger">Danger</Badge>
<Badge variant="info">Info</Badge>
<Badge variant="light">Light</Badge>
<Badge variant="dark">Dark</Badge>
<Badge variant="muted">Muted</Badge>
```

## Режимы (mode)

| Mode | Описание | Применение |
|------|----------|------------|
| `solid` | Залитый фон | Основной статус |
| `outline` | Рамка без фона | Второстепенный |
| `ghost` | Только текст | На цветном фоне |

```tsx
<Badge mode="solid" variant="success">Оплачено</Badge>
<Badge mode="outline" variant="warning">В ожидании</Badge>
<Badge mode="ghost" variant="info">Черновик</Badge>
```

## Размеры

| size | Высота | Текст |
|------|--------|-------|
| xs | h-4 | text-xs |
| sm | h-5 | text-sm |
| md | h-6 | text-md |
| lg | h-6 | text-lg |
| xl | h-6 | text-xl |

## Типовые комбинации

| Сценарий | variant | mode |
|----------|---------|------|
| Статус "Активен" | success | solid |
| Статус "Ожидание" | warning | outline |
| Статус "Ошибка" | danger | solid |
| Тег/категория | default | solid |
| Счётчик | muted | ghost |
| Новая функция | primary | solid |
| Архив | muted | outline |

## В таблице

```tsx
<TableCell>
  <Badge variant={row.status === 'active' ? 'success' : 'muted'}>
    {row.status}
  </Badge>
</TableCell>
```
