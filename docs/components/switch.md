# Switch

Переключатель для булевых значений.

## Импорт

```tsx
import { Switch } from 'vibe-ui-kit'
```

## Базовое

```tsx
<Switch />
<Switch defaultChecked />
<Switch disabled />
<Switch checked={on} onCheckedChange={setOn} />
```

## Пропсы

| Prop | Тип | Default | Описание |
|------|-----|---------|----------|
| variant | `default` \| `primary` \| `success` \| `warning` \| `danger` | `default` | Цвет |
| size | `xs` \| `sm` \| `md` \| `lg` \| `xl` | `md` | Размер |
| checked | `boolean` | — | Состояние |
| defaultChecked | `boolean` | `false` | Начальное состояние |
| onCheckedChange | `(checked: boolean) => void` | — | Колбэк |
| disabled | `boolean` | `false` | Отключён |

## С Label

```tsx
<div className="flex items-center gap-2">
  <Switch id="airplane" />
  <Label htmlFor="airplane">Airplane Mode</Label>
</div>
```
