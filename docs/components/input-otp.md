# InputOTP

Поле ввода одноразового кода (OTP). Построено на библиотеке `input-otp`, предоставляет стилизованные слоты, группы и разделители.

---

## Использование

```tsx
import { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator } from 'vibe-ui-kit'

// 6-значный код без разделителя
<InputOTP maxLength={6}>
  <InputOTPGroup>
    <InputOTPSlot index={0} />
    <InputOTPSlot index={1} />
    <InputOTPSlot index={2} />
    <InputOTPSlot index={3} />
    <InputOTPSlot index={4} />
    <InputOTPSlot index={5} />
  </InputOTPGroup>
</InputOTP>

// Два блока по 3 цифры с разделителем
<InputOTP maxLength={6}>
  <InputOTPGroup>
    <InputOTPSlot index={0} />
    <InputOTPSlot index={1} />
    <InputOTPSlot index={2} />
  </InputOTPGroup>
  <InputOTPSeparator />
  <InputOTPGroup>
    <InputOTPSlot index={3} />
    <InputOTPSlot index={4} />
    <InputOTPSlot index={5} />
  </InputOTPGroup>
</InputOTP>

// Ошибка (variant="danger")
<InputOTP maxLength={4}>
  <InputOTPGroup>
    <InputOTPSlot index={0} variant="danger" />
    <InputOTPSlot index={1} variant="danger" />
    <InputOTPSlot index={2} variant="danger" />
    <InputOTPSlot index={3} variant="danger" />
  </InputOTPGroup>
</InputOTP>

// Размер
<InputOTP maxLength={4}>
  <InputOTPGroup>
    <InputOTPSlot index={0} size="lg" />
    <InputOTPSlot index={1} size="lg" />
    <InputOTPSlot index={2} size="lg" />
    <InputOTPSlot index={3} size="lg" />
  </InputOTPGroup>
</InputOTP>

// Управляемый компонент
<InputOTP maxLength={6} value={otp} onChange={setOtp}>
  <InputOTPGroup>
    {Array.from({ length: 6 }, (_, i) => <InputOTPSlot key={i} index={i} />)}
  </InputOTPGroup>
</InputOTP>
```

---

## Компоненты

### InputOTP

Корневой компонент — обёртка над `OTPInput` из `input-otp`.

| Проп                 | Тип       | По умолчанию | Описание                                       |
| -------------------- | --------- | ------------ | ---------------------------------------------- |
| `maxLength`          | `number`  | —            | Количество символов (обязательный)             |
| `value`              | `string`  | —            | Управляемое значение                           |
| `onChange`           | `(value: string) => void` | — | Колбэк при изменении                 |
| `containerClassName` | `string`  | —            | Классы для внешнего контейнера                 |
| `className`          | `string`  | —            | Классы для скрытого `<input>`                  |

---

### InputOTPGroup

Группирует слоты в единый блок (соседние слоты делят рамку).

---

### InputOTPSlot

Отдельная ячейка для одного символа.

| Проп      | Тип              | По умолчанию | Описание                              |
| --------- | ---------------- | ------------ | ------------------------------------- |
| `index`   | `number`         | —            | Индекс символа в OTP-коде (обязательный) |
| `variant` | `InputOTPVariant` | `'default'` | Цветовой вариант                      |
| `size`    | `InputOTPSize`   | `'md'`       | Размер ячейки                         |

---

### InputOTPSeparator

Визуальный разделитель между группами слотов. Рендерит дефис `-`, `role="separator"`.

---

## variant

| variant   | Использование             |
| --------- | ------------------------- |
| `default` | Обычный ввод кода         |
| `danger`  | Ошибка — неверный код     |

Активный слот (`data-[active=true]`) получает `ring-2` и цвет кольца по варианту.

---

## size

| size | Размер ячейки |
| ---- | ------------- |
| `xs` | 24×24 px      |
| `sm` | 32×32 px      |
| `md` | 40×40 px      |
| `lg` | 48×48 px      |
| `xl` | 56×56 px      |

---

## Экспорты

```ts
import { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator } from 'vibe-ui-kit'

import type {
  InputOTPProps,
  InputOTPGroupProps,
  InputOTPSlotProps,
  InputOTPSeparatorProps,
  InputOTPVariant,
  InputOTPSize,
} from 'vibe-ui-kit'

// tv()-конфиги
import { inputOTPRoot, inputOTPGroup, inputOTPSlot, inputOTPSeparator } from 'vibe-ui-kit'
```

---

## Смотрите также

- [field.md](field.md) — обёртка с label и ошибкой
- [input.md](input.md) — обычное текстовое поле
- [../props.md](../props.md) — variant, size, disabled
