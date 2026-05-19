# Textarea

Многострочное поле ввода.

## Импорт

```tsx
import { Textarea } from 'vibe-ui-kit'
```

## Базовое

```tsx
<Textarea placeholder="Введите текст..." />
<Textarea rows={5} />
<Textarea disabled />
```

## Пропсы

| Prop | Тип | Default | Описание |
|------|-----|---------|----------|
| variant | `default` \| `material` | `default` | Стиль |
| size | `xs` \| `sm` \| `md` \| `lg` \| `xl` | `md` | Размер |
| resize | `none` \| `vertical` \| `horizontal` \| `both` | `vertical` | Изменение размера |
| rows | `number` | — | Количество строк |

## Auto-resize

```tsx
<Textarea autoResize />
```

## С Label

```tsx
import { Field } from 'vibe-ui-kit'

<Field label="Описание" helperText="Максимум 500 символов">
  <Textarea />
</Field>
```
