# Textarea

Многострочное поле ввода с вариантами цвета, размерами и управлением ресайзом.

---

## Использование

```tsx
import { Textarea } from 'vibe-ui-kit'

// Базовое
<Textarea placeholder="Введите текст..." />

// Варианты состояния
<Textarea variant="success" placeholder="Всё хорошо" />
<Textarea variant="danger" placeholder="Ошибка" />
<Textarea variant="warning" placeholder="Предупреждение" />

// Размеры
<Textarea size="sm" placeholder="Маленькое" />
<Textarea size="lg" placeholder="Большое" />

// Управление ресайзом
<Textarea resize="none" placeholder="Нельзя изменить размер" />
<Textarea resize="both" placeholder="Любое направление" />

// Состояния HTML
<Textarea disabled placeholder="Отключено" />
<Textarea readOnly value="Только для чтения" />
```

---

## Пропсы

| Проп        | Тип               | По умолчанию | Описание                                   |
| ----------- | ----------------- | ------------ | ------------------------------------------ |
| `variant`   | `TextareaVariant` | `'default'`  | Цвет рамки и кольца фокуса                 |
| `size`      | `TextareaSize`    | `'md'`       | Размер: xs, sm, md, lg, xl                 |
| `resize`    | `TextareaResize`  | `'vertical'` | Направление ресайза                        |
| `className` | `string`          | —            | Дополнительные CSS-классы                  |
| `...props`  | `TextareaHTMLAttributes` | —   | Все стандартные атрибуты `<textarea>`      |

> `size` исключён из стандартных HTML-атрибутов (переопределён).

---

## variant

| variant   | Использование                              |
| --------- | ------------------------------------------ |
| `default` | Нейтральное поле                           |
| `muted`   | Приглушённый фон, второстепенное поле      |
| `info`    | Информационный контекст                    |
| `success` | Успешная валидация                         |
| `warning` | Предупреждение о вводе                     |
| `danger`  | Ошибка валидации                           |

---

## size

| size | Минимальная высота | Текст    |
| ---- | ------------------ | -------- |
| xs   | min-h-16           | text-xs  |
| sm   | min-h-20           | text-sm  |
| md   | min-h-24           | text-md  |
| lg   | min-h-28           | text-lg  |
| xl   | min-h-32           | text-xl  |

---

## resize

| resize       | Поведение                      |
| ------------ | ------------------------------ |
| `none`       | Ресайз заблокирован            |
| `vertical`   | Только по вертикали (default)  |
| `horizontal` | Только по горизонтали          |
| `both`       | В любом направлении            |

---

## Состояния

- **disabled** — `opacity-50 cursor-not-allowed`
- **readOnly** — фон `default-50`, текст `default-600`, кольцо фокуса скрыто

---

## Экспорты

```ts
import { Textarea, textarea } from 'vibe-ui-kit'
import type { TextareaProps, TextareaVariant, TextareaSize, TextareaResize } from 'vibe-ui-kit'
```

`textarea` — экспортированный `tv()`-конфиг для расширения.

---

## Смотрите также

- [../props.md](../props.md) — variant, size
- [../colors.md](../colors.md) — цветовая палитра
- `src/components/ui/Textarea/Textarea.tsx` — реализация
