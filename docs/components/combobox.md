# Combobox

Поле выбора с поиском: выпадающий список, фильтруемый через `CommandInput`. Строится поверх `Popover` + `Command`.

---

## Использование

```tsx
import { Combobox } from 'vibe-ui-kit'

const options = [
  { value: 'react', label: 'React' },
  { value: 'vue', label: 'Vue' },
  { value: 'svelte', label: 'Svelte' },
]

// Базовое
<Combobox options={options} value={value} onValueChange={setValue} />

// С кастомными текстами
<Combobox
  options={options}
  value={value}
  onValueChange={setValue}
  placeholder="Выберите фреймворк..."
  searchPlaceholder="Поиск фреймворка..."
  emptyText="Ничего не найдено."
/>

// Размеры
<Combobox options={options} size="sm" />
<Combobox options={options} size="lg" />

// Отключённое
<Combobox options={options} disabled />
```

---

## Пропсы

| Проп               | Тип                         | По умолчанию          | Описание                               |
| ------------------ | --------------------------- | --------------------- | -------------------------------------- |
| `options`          | `ComboboxOption[]`          | —                     | Список вариантов `{ value, label }`    |
| `value`            | `string`                    | —                     | Текущее выбранное значение             |
| `onValueChange`    | `(value: string) => void`   | —                     | Колбэк изменения выбора                |
| `placeholder`      | `string`                    | `'Выберите...'`       | Текст триггера при отсутствии выбора   |
| `searchPlaceholder`| `string`                    | `'Поиск...'`          | Плейсхолдер поля поиска                |
| `emptyText`        | `string`                    | `'Ничего не найдено.'`| Текст при пустом результате поиска     |
| `size`             | `ComboboxSize`              | `'md'`                | Размер триггера: sm, md, lg            |
| `disabled`         | `boolean`                   | `false`               | Отключает компонент                    |
| `className`        | `string`                    | —                     | Дополнительные классы на триггере      |

---

## size

| size | Высота | Паддинг |
| ---- | ------ | ------- |
| sm   | h-9    | px-2.5  |
| md   | h-10   | px-3    |
| lg   | h-11   | px-3    |

---

## ComboboxOption

```ts
interface ComboboxOption {
  value: string
  label: string
}
```

Повторный выбор того же значения сбрасывает его (передаёт `''` в `onValueChange`).

---

## Экспорты

```ts
import { Combobox } from 'vibe-ui-kit'
import type { ComboboxProps, ComboboxOption, ComboboxSize } from 'vibe-ui-kit'
```

---

## Смотрите также

- [command.md](command.md) — Command-примитивы, используемые внутри
- [../props.md](../props.md) — variant, mode, size, disabled, icons
