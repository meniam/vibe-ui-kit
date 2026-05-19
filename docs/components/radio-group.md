# RadioGroup

Группа радиокнопок на базе `@radix-ui/react-radio-group`. Вариант и размер задаются на уровне группы и наследуются всеми элементами; при необходимости переопределяются на отдельном `RadioGroupItem`.

---

## Использование

```tsx
import { RadioGroupRoot, RadioGroupItem } from 'vibe-ui-kit'

// Базовое (вертикальная группа)
<RadioGroupRoot defaultValue="b">
  <RadioGroupItem value="a" />
  <RadioGroupItem value="b" />
  <RadioGroupItem value="c" />
</RadioGroupRoot>

// Горизонтальная группа
<RadioGroupRoot orientation="horizontal" defaultValue="yes">
  <RadioGroupItem value="yes" />
  <RadioGroupItem value="no" />
</RadioGroupRoot>

// Variant и size на уровне группы
<RadioGroupRoot variant="success" size="lg" defaultValue="1">
  <RadioGroupItem value="1" />
  <RadioGroupItem value="2" />
</RadioGroupRoot>

// Переопределение variant/size на отдельном элементе
<RadioGroupRoot defaultValue="a">
  <RadioGroupItem value="a" />
  <RadioGroupItem value="b" variant="danger" size="sm" />
</RadioGroupRoot>

// Controlled
<RadioGroupRoot value={value} onValueChange={setValue}>
  <RadioGroupItem value="option1" />
  <RadioGroupItem value="option2" />
</RadioGroupRoot>

// Disabled
<RadioGroupRoot defaultValue="a">
  <RadioGroupItem value="a" />
  <RadioGroupItem value="b" disabled />
</RadioGroupRoot>
```

---

## Пропсы

### RadioGroupRoot

Расширяет `@radix-ui/react-radio-group` Root. `orientation` здесь управляет CSS-раскладкой.

| Проп          | Тип                  | По умолчанию | Описание                                        |
| ------------- | -------------------- | ------------ | ----------------------------------------------- |
| `variant`     | `RadioGroupVariant`  | `'primary'`  | Цвет по умолчанию для всех элементов группы      |
| `size`        | `RadioGroupSize`     | `'md'`       | Размер по умолчанию для всех элементов группы    |
| `orientation` | `'vertical' \| 'horizontal'` | `'vertical'` | Раскладка элементов              |
| `value`       | `string`             | —            | Управляемое значение                            |
| `defaultValue`| `string`             | —            | Начальное значение (неуправляемый режим)         |
| `onValueChange` | `(value: string) => void` | —     | Коллбэк при изменении выбора                    |
| `disabled`    | `boolean`            | `false`      | Отключает всю группу                            |
| `className`   | `string`             | —            | Дополнительные классы                           |

### RadioGroupItem

| Проп        | Тип                 | По умолчанию        | Описание                                  |
| ----------- | ------------------- | ------------------- | ----------------------------------------- |
| `value`     | `string`            | —                   | Значение элемента (обязательно)           |
| `variant`   | `RadioGroupVariant` | наследуется от Root | Переопределяет цвет отдельного элемента   |
| `size`      | `RadioGroupSize`    | наследуется от Root | Переопределяет размер отдельного элемента |
| `disabled`  | `boolean`           | `false`             | Отключает отдельный элемент               |
| `className` | `string`            | —                   | Дополнительные классы                     |

---

## variant

| variant   | Цвет рамки / индикатора |
| --------- | ----------------------- |
| `default` | default-300 / default-800 |
| `primary` | primary-300 / primary-600 |
| `success` | success-300 / success-600 |
| `warning` | warning-300 / warning-500 |
| `danger`  | danger-300 / danger-600   |

---

## size

| size | Размер кружка | Размер индикатора |
| ---- | ------------- | ----------------- |
| xs   | h-3 w-3       | h-1 w-1           |
| sm   | h-4 w-4       | h-1.5 w-1.5       |
| md   | h-5 w-5       | h-2 w-2           |
| lg   | h-6 w-6       | h-2.5 w-2.5       |
| xl   | h-7 w-7       | h-3 w-3           |

---

## Экспорты

```ts
import { RadioGroupRoot, RadioGroupItem, radioGroupRoot, radioGroupItem, radioGroupIndicator } from 'vibe-ui-kit'
import type { RadioGroupRootProps, RadioGroupItemProps, RadioGroupVariant, RadioGroupSize } from 'vibe-ui-kit'
```

---

## Смотрите также

- [../props.md](../props.md) — variant, size, disabled
- [../colors.md](../colors.md) — цветовая палитра
- `src/components/ui/RadioGroup/RadioGroup.tsx` — реализация
