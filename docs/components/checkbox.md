# Checkbox

Чекбокс для булевых значений.

## Импорт

```tsx
import { Checkbox } from 'vibe-ui-kit'
```

## Базовое

```tsx
<Checkbox />
<Checkbox defaultChecked />
<Checkbox disabled />
<Checkbox checked={checked} onCheckedChange={setChecked} />
```

## Пропсы

| Prop | Тип | Default | Описание |
|------|-----|---------|----------|
| variant | `default` \| `primary` \| `success` \| `warning` \| `danger` | `default` | Цвет |
| size | `xs` \| `sm` \| `md` \| `lg` \| `xl` | `md` | Размер |
| checked | `boolean` \| `'indeterminate'` | — | Состояние |
| defaultChecked | `boolean` | `false` | Начальное состояние |
| onCheckedChange | `(checked: boolean) => void` | — | Колбэк |
| disabled | `boolean` | `false` | Отключён |

## С Label

```tsx
import { Label } from 'vibe-ui-kit'

<div className="flex items-center gap-2">
  <Checkbox id="terms" />
  <Label htmlFor="terms">Согласен с условиями</Label>
</div>
```
