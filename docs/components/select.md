# Select

Выпадающий список на Radix UI Select.

## Импорт

```tsx
import {
  SelectRoot, SelectTrigger, SelectValue, SelectContent,
  SelectItem, SelectLabel, SelectSeparator, SelectGroup
} from 'vibe-ui-kit'
```

## Базовое

```tsx
<SelectRoot>
  <SelectTrigger>
    <SelectValue placeholder="Выберите..." />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="one">Первый</SelectItem>
    <SelectItem value="two">Второй</SelectItem>
  </SelectContent>
</SelectRoot>
```

## Управляемый

```tsx
const [value, setValue] = React.useState('')

<SelectRoot value={value} onValueChange={setValue}>
  <SelectTrigger><SelectValue /></SelectTrigger>
  <SelectContent>...</SelectContent>
</SelectRoot>
```

## Группы

```tsx
<SelectContent>
  <SelectGroup>
    <SelectLabel>Фрукты</SelectLabel>
    <SelectItem value="apple">Яблоко</SelectItem>
    <SelectItem value="orange">Апельсин</SelectItem>
  </SelectGroup>
  <SelectSeparator />
  <SelectGroup>
    <SelectLabel>Овощи</SelectLabel>
    <SelectItem value="carrot">Морковь</SelectItem>
  </SelectGroup>
</SelectContent>
```

## Пропсы

### SelectTrigger

| Prop | Тип | Default | Описание |
|------|-----|---------|----------|
| variant | `default` \| `muted` \| `info` \| `success` \| `warning` \| `danger` | `default` | Цвет рамки |
| size | `xs` \| `sm` \| `md` \| `lg` \| `xl` | `md` | Размер |

### SelectContent

| Prop | Тип | Default | Описание |
|------|-----|---------|----------|
| position | `popper` \| `item-aligned` | `popper` | Позиционирование |

### SelectItem

| Prop | Тип | Default | Описание |
|------|-----|---------|----------|
| value | `string` | — | Значение |
| disabled | `boolean` | `false` | Отключить |

### SelectRoot

| Prop | Описание |
|------|----------|
| value / defaultValue | Текущее значение |
| onValueChange | Колбэк при изменении |
| open / defaultOpen | Состояние открытия |
| onOpenChange | Колбэк при открытии/закрытии |
| disabled | Отключить весь селект |
| required | Обязательное поле |

## Размеры

| size | Высота | Текст |
|------|--------|-------|
| xs | h-8 | text-xs |
| sm | h-9 | text-sm |
| md | h-10 | text-md |
| lg | h-11 | text-lg |
| xl | h-12 | text-xl |

## Варианты цвета

- `default` — серый border-default-200
- `muted` — приглушённый bg-default-50
- `info` — синий border-info-300
- `success` — зелёный border-success-300
- `warning` — жёлтый border-warning-300
- `danger` — красный border-danger-300

## Примеры

**Фильтр в таблице:**
```tsx
<SelectRoot value={status} onValueChange={setStatus}>
  <SelectTrigger size="sm" variant="muted" className="w-36">
    <SelectValue />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="all">Все</SelectItem>
    <SelectItem value="active">Активные</SelectItem>
    <SelectItem value="archived">Архив</SelectItem>
  </SelectContent>
</SelectRoot>
```

**С валидацией:**
```tsx
<SelectRoot onValueChange={(v) => setError(v === 'invalid' ? 'Ошибка' : null)}>
  <SelectTrigger variant={error ? 'danger' : 'default'}>
    <SelectValue placeholder="Выберите..." />
  </SelectTrigger>
  ...
</SelectRoot>
```

**Каскадный выбор:**
```tsx
const [continent, setContinent] = React.useState('')
const [country, setCountry] = React.useState('')

<SelectRoot value={continent} onValueChange={(v) => { setContinent(v); setCountry(''); }}>
  ...
</SelectRoot>

<SelectRoot value={country} onValueChange={setCountry} disabled={!continent}>
  ...
</SelectRoot>
```
