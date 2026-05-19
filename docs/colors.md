# Цветовая палитра

Правила использования цветов в компонентах.

---

## Базовый принцип

Используем **`default`** (slate) вместо `gray`. В Tailwind v4 `--color-default-*` — алиас для slate. Никогда не используй `gray-*` напрямую.

---

## Палитра default (slate)

| Оттенок       | Назначение                                              |
| ------------- | ------------------------------------------------------- |
| `default-50`  | Фон muted/readonly полей, приглушённый фон              |
| `default-100` | Фон disabled-элементов                                  |
| `default-200` | Граница default, disabled, readonly                     |
| `default-300` | Граница элементов форм (checkbox, toggle)               |
| `default-400` | Placeholder, иконки, disabled-текст                     |
| `default-500` | Muted-текст, focus ring muted                           |
| `default-600` | Readonly-текст                                          |
| `default-700` | Основной текст нейтральных элементов                    |
| `default-800` | Тёмные фоны (dark-кнопки, toggle checked)               |
| `default-900` | Очень тёмный фон                                        |

---

## Семантические палитры

Каждая палитра: 50–950. Определены в `src/styles/globals.css` через `@theme`.

| Имя       | Цвет  | Оттенки для UI             |
| --------- | ----- | -------------------------- |
| `primary` | blue  | 300 border, 500 ring, 600 bg/text, 700 hover |
| `success` | green | 300 border, 500 ring, 600 bg/text, 700 hover |
| `warning` | amber | 300 border, 400 bg, 500 ring/hover, 600 text |
| `danger`  | red   | 300 border, 500 ring, 600 bg/text, 700 hover |
| `info`    | sky   | 300 border, 500 ring, 600 bg/text, 700 hover |

---

## Паттерн для variant в полях ввода (Input, Select, Textarea)

```ts
variant: {
  default: 'border-default-200 focus:border-default-200 focus:ring-default-500',
  muted:   'border-default-200 bg-default-50 text-default-500 focus:border-default-400 focus:ring-default-400',
  info:    'border-info-300 focus:border-info-500 focus:ring-info-500',
  success: 'border-success-300 focus:border-success-500 focus:ring-success-500',
  warning: 'border-warning-300 focus:border-warning-500 focus:ring-warning-500',
  danger:  'border-danger-300 focus:border-danger-500 focus:ring-danger-500',
}
```

Паттерн: `border-{variant}-300` → `focus:border-{variant}-500` → `focus:ring-{variant}-500`.

---

## Состояния

### disabled

```
bg-default-100
text-default-400
border-default-200
cursor-not-allowed
focus:ring-0  (отключить ring)
```

### readonly

```
bg-default-50
text-default-600
border-default-200
focus:ring-0
```

---

## Специальные цвета

### required (звёздочка)

```
after:ml-0.5 after:text-rose-600 after:content-['*']
```

При `disabled + required`:

```
after:text-default-400  (muted звёздочка)
```

### Placeholder

```
placeholder:text-default-400
```

### Иконки в полях

```
text-default-400
hover:text-default-600
```

---

## Запреты

- Не использовать `gray-*` — только `default-*` (slate)
- Не смешивать семантические цвета в одном элементе без явной причины

---

## Смотрите также

- [props.md](props.md) — variant, mode, size, disabled
- `src/styles/globals.css` — определения `@theme` токенов
