# Цветовая палитра

## Скейлы

Каждый цвет имеет шкалу 50–950.

| Токен | 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950 |
|-------|----|-----|-----|-----|-----|-----|-----|-----|-----|-----|-----|
| `default` | bg | hover | border | focus | — | — | text | — | dark | — | — |
| `primary` | — | — | — | — | — | accent | solid | hover | — | — | — |
| `success` | — | — | light | — | warning | — | solid | hover | — | — | — |
| `danger` | — | light | — | — | — | — | solid | hover | — | — | — |
| `warning` | — | — | — | — | solid | — | — | — | — | — | — |
| `info` | — | — | — | — | — | solid | hover | — | — | — | — |

## Примеры использования

**Solid кнопка:**
```
bg-primary-600 hover:bg-primary-700
```

**Outline кнопка:**
```
border-primary-600 text-primary-600 hover:bg-primary-600
```

**Focus ring:**
```
focus-visible:ring-primary-500
```

## Пользовательские токены

```css
@theme {
  --color-primary-50: oklch(0.97 0.01 240);
  --color-primary-500: oklch(0.62 0.18 240);
}
```
