# Slider

Ползунок на базе Radix UI Slider. Доступен как удобный компонент `<Slider>` и как набор примитивов для гибкой сборки.

---

## Использование

```tsx
import { Slider } from 'vibe-ui-kit'

// Базовый
<Slider defaultValue={[50]} min={0} max={100} step={1} />

// Вариант и размер
<Slider variant="success" size="lg" defaultValue={[30]} />

// Управляемый
<Slider value={[value]} onValueChange={([v]) => setValue(v)} />

// Диапазон (два ползунка)
<Slider defaultValue={[20, 80]} />

// Примитивы для кастомной разметки
import { SliderRoot, SliderTrack, SliderRange, SliderThumb } from 'vibe-ui-kit'

<SliderRoot defaultValue={[40]} size="sm">
  <SliderTrack size="sm">
    <SliderRange variant="danger" />
  </SliderTrack>
  <SliderThumb variant="danger" size="sm" />
</SliderRoot>
```

---

## Пропсы

### Slider (удобный компонент)

| Проп           | Тип             | По умолчанию | Описание                                      |
| -------------- | --------------- | ------------ | --------------------------------------------- |
| `variant`      | `SliderVariant` | `'primary'`  | Цвет заполненной полосы и ползунка            |
| `size`         | `SliderSize`    | `'md'`       | Размер: xs, sm, md, lg, xl                    |
| `value`        | `number[]`      | —            | Управляемое значение                          |
| `defaultValue` | `number[]`      | —            | Начальное неуправляемое значение              |
| `onValueChange`| `(v: number[]) => void` | — | Колбэк при изменении                      |
| `min`          | `number`        | `0`          | Минимальное значение                          |
| `max`          | `number`        | `100`        | Максимальное значение                         |
| `step`         | `number`        | `1`          | Шаг                                           |
| `disabled`     | `boolean`       | `false`      | Отключает ползунок                            |
| `className`    | `string`        | —            | Дополнительные CSS-классы                     |

### SliderTrack / SliderRoot

Принимают `size?: SliderSize` и стандартные пропсы Radix.

### SliderRange / SliderThumb

Принимают `variant?: SliderVariant` (ThumbProps — также `size?: SliderSize`).

---

## variant — цвет

| variant   | Описание              |
| --------- | --------------------- |
| `default` | Тёмно-серый           |
| `primary` | Синий (основной)      |
| `success` | Зелёный               |
| `warning` | Жёлтый                |
| `danger`  | Красный               |

---

## size

| size | Высота трека | Размер ползунка |
| ---- | ------------ | --------------- |
| `xs` | h-0.5        | h-3 w-3         |
| `sm` | h-1          | h-3.5 w-3.5     |
| `md` | h-1.5        | h-4 w-4         |
| `lg` | h-2          | h-5 w-5         |
| `xl` | h-3          | h-6 w-6         |

---

## Экспорты

```ts
import { Slider, SliderRoot, SliderTrack, SliderRange, SliderThumb } from 'vibe-ui-kit'
import type {
  SliderProps,
  SliderRootProps,
  SliderTrackProps,
  SliderRangeProps,
  SliderThumbProps,
  SliderVariant,
  SliderSize,
} from 'vibe-ui-kit'
```

`tv()`-конфиги: `sliderRoot`, `sliderTrack`, `sliderRange`, `sliderThumb`.

---

## Смотрите также

- [../props.md](../props.md) — variant, size, disabled
- [../colors.md](../colors.md) — цветовая палитра
- `src/components/ui/Slider/Slider.tsx` — реализация
