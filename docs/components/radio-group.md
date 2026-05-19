# RadioGroup

Группа радио-кнопок для выбора одного значения.

## Импорт

```tsx
import { RadioGroupRoot, RadioGroupItem } from 'vibe-ui-kit'
```

## Базовое

```tsx
<RadioGroupRoot defaultValue="one">
  <RadioGroupItem value="one">Option One</RadioGroupItem>
  <RadioGroupItem value="two">Option Two</RadioGroupItem>
  <RadioGroupItem value="three">Option Three</RadioGroupItem>
</RadioGroupRoot>
```

## Управляемый

```tsx
const [value, setValue] = React.useState('one')

<RadioGroupRoot value={value} onValueChange={setValue}>
  ...
</RadioGroupRoot>
```

## Пропсы RadioGroupRoot

| Prop | Тип | Описание |
|------|-----|----------|
| value | `string` | Выбранное значение |
| defaultValue | `string` | Начальное значение |
| onValueChange | `(value: string) => void` | Колбэк |
| orientation | `horizontal` \| `vertical` | `vertical` | Расположение |

## Пропсы RadioGroupItem

| Prop | Тип | Описание |
|------|-----|----------|
| value | `string` | Значение (обязательно) |
| disabled | `boolean` | Отключить пункт |

## С Label

```tsx
<div className="flex items-center gap-2">
  <RadioGroupItem value="option" id="option" />
  <Label htmlFor="option">Label</Label>
</div>
```
