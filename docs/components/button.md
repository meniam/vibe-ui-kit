# Button

Полиморфная кнопка/ссылка с variant × mode системой.

## Импорт

```tsx
import { Button } from 'vibe-ui-kit'
```

## Базовое

```tsx
<Button>Сохранить</Button>
<Button variant="danger" mode="outline">Удалить</Button>
<Button mode="utility"><SettingsIcon /></Button>
```

## Пропсы

| Prop | Тип | Default | Описание |
|------|-----|---------|----------|
| variant | `default` \| `primary` \| `secondary` \| `success` \| `warning` \| `danger` \| `info` \| `light` \| `dark` \| `muted` | `primary` | Цветовая палитра |
| mode | `solid` \| `outline` \| `ghost` \| `link` \| `close` \| `utility` | `solid` | Визуальный стиль |
| size | `xs` \| `sm` \| `md` \| `lg` \| `xl` | `md` | Размер |
| loading | `boolean` | `false` | Состояние загрузки |
| disabled | `boolean` | `false` | Отключена |
| startIcon | `ReactNode` | — | Иконка слева |
| endIcon | `ReactNode` | — | Иконка справа |
| href | `string` | — | Рендер как `<a>` |

## Режимы (mode)

| Mode | Описание | Применение |
|------|----------|------------|
| `solid` | Залитый фон | Главное действие |
| `outline` | Рамка без фона | Второстепенное |
| `ghost` | Без рамки, заливка при hover | Третичное |
| `link` | Текст + underline при hover | Навигация |
| `close` | Круглая кнопка-крест | Закрытие |
| `utility` | Квадратная иконка | Тулбар |

## Размеры

| size | Высота | px | py | Текст |
|------|--------|-----|-----|-------|
| xs | h-8 | px-2 | py-2 | text-xs |
| sm | h-9 | px-2.5 | py-2 | text-sm |
| md | h-10 | px-3 | py-2.5 | text-md |
| lg | h-11 | px-3 | py-3 | text-lg |
| xl | h-12 | px-4 | py-3 | text-xl |

## Примеры

**С иконками:**
```tsx
<Button startIcon={<PlusIcon />}>Добавить</Button>
<Button endIcon={<ArrowRightIcon />}>Далее</Button>
```

**Loading:**
```tsx
<Button loading>Сохранение...</Button>
```

**Как ссылка:**
```tsx
<Button href="/profile" mode="outline">Профиль</Button>
<Button href="https://example.com" target="_blank" mode="link">Внешняя</Button>
```

**hoverVariant:**
```tsx
<Button mode="ghost" variant="default" hoverVariant="danger">
  Удалить (hover)
</Button>
```

**Типовые комбинации:**

| Действие | variant | mode |
|----------|---------|------|
| Сохранить | success | solid |
| Отменить | default | outline |
| Удалить | danger | outline |
| Настройки | default | utility |
