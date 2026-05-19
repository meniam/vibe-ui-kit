# Input

Поле ввода текста с вариантами цвета, размерами, иконками и material-режимом.

## Импорт

```tsx
import { Input } from 'vibe-ui-kit'
```

## Базовое использование

```tsx
<Input placeholder="Введите имя" />
<Input type="password" placeholder="Пароль" />
<Input type="email" disabled value="disabled@example.com" />
```

## Пропсы

| Prop | Тип | Default | Описание |
|------|-----|---------|----------|
| variant | `default` \| `muted` \| `info` \| `success` \| `warning` \| `danger` | `default` | Цвет рамки и фокуса |
| mode | `default` \| `inline` | `default` | Ширина: full-width или auto |
| size | `xs` \| `sm` \| `md` \| `lg` \| `xl` | `md` | Размер поля |
| startIcon | `ReactNode` | — | Иконка слева внутри поля |
| endIcon | `ReactNode` | — | Иконка справа внутри поля |
| material | `boolean` | `false` | Плавающий лейбл (требует placeholder) |
| disabled | `boolean` | `false` | Отключено |
| readOnly | `boolean` | `false` | Только чтение |

## Варианты цвета (variant)

Используйте семантические варианты для валидации или статуса:

```tsx
<Input variant="default" placeholder="Обычное поле" />
<Input variant="muted" placeholder="Приглушённое" />
<Input variant="info" placeholder="Информация" />
<Input variant="success" placeholder="Успех" />
<Input variant="warning" placeholder="Предупреждение" />
<Input variant="danger" placeholder="Ошибка" />
```

## Режимы (mode)

| Mode | Описание |
|------|----------|
| `default` | Полная ширина (w-full) |
| `inline` | Авто-ширина (min-w по размеру: xs=20, sm=24, md=32, lg=40, xl=48) |

```tsx
<div className="flex gap-2">
  <Input mode="inline" size="sm" placeholder="Small" />
  <Input mode="inline" size="md" placeholder="Medium" />
</div>
```

## Размеры

| size | Высота | padding-x | Текст |
|------|--------|-----------|-------|
| xs | h-8 | px-2 | text-xs |
| sm | h-9 | px-2.5 | text-sm |
| md | h-10 | px-3 | text-md |
| lg | h-11 | px-3 | text-lg |
| xl | h-12 | px-4 | text-xl |

## С иконками

Иконки автоматически позиционируются внутри поля:

```tsx
<Input startIcon={<SearchIcon />} placeholder="Поиск..." />
<Input endIcon={<CheckIcon />} variant="success" />
<Input startIcon={<UserIcon />} endIcon={<ChevronIcon />} placeholder="Выбор" />
```

## Material режим (плавающий лейбл)

Placeholder превращается в плавающий лейбл при фокусе или заполнении:

```tsx
<Input material placeholder="Email" name="email" />
<Input material placeholder="Пароль" type="password" />
```

Требования для material:
- Обязательно `placeholder` — он становится лейблом
- `name` или `id` для связи label с input

## Состояния

```tsx
{/* Отключено */}
<Input disabled placeholder="Недоступно" />

{/* Только чтение */}
<Input readOnly value="Нельзя редактировать" />

{/* Ошибка валидации */}
<Input variant="danger" placeholder="Неверный формат" />
```

## В форме с Field

```tsx
import { Field } from 'vibe-ui-kit'

<Field label="Email" error={error} required>
  <Input
    type="email"
    variant={error ? 'danger' : 'default'}
    placeholder="name@company.com"
  />
</Field>
```

## Типовые комбинации

| Сценарий | variant | mode | size |
|----------|---------|------|------|
| Основная форма | default | default | md |
| Фильтр в таблице | default | inline | sm |
| Поле ошибки | danger | default | md |
| Поиск | default | default | md + startIcon |
| Inline-редактирование | default | inline | sm |
