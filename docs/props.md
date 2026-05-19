# Пропсы

## variant — цвет

| Значение | Применение |
|----------|------------|
| `primary` | Главное действие (CTA) |
| `danger` | Удалить, отклонить |
| `success` | Сохранить, подтвердить |
| `warning` | Предупреждение |
| `info` | Информация |
| `default` | Нейтральное |
| `secondary` | Второстепенное |
| `muted` | Приглушённое |
| `light` | Светлый фон |
| `dark` | Тёмный акцент |

## mode — стиль

| Значение | Описание |
|----------|----------|
| `solid` | Залитый фон |
| `outline` | Рамка без фона |
| `ghost` | Без фона/рамки |
| `link` | Ссылка |
| `close` | Круглая кнопка-крест |
| `utility` | Иконка-кнопка |

## size — размер

| size | Высота | Текст |
|------|--------|-------|
| `xs` | h-8 | text-xs |
| `sm` | h-9 | text-sm |
| `md` | h-10 | text-md |
| `lg` | h-11 | text-lg |
| `xl` | h-12 | text-xl |

Высота совпадает с Input и Button — для выравнивания в формах.

## Иконки

```tsx
<Button startIcon={<Icon />}>Text</Button>
<Button endIcon={<Icon />}>Text</Button>
<Button mode="utility"><Icon /></Button>
```

Иконки оборачиваются в `<span data-icon="true">`. CSS `[&_[data-icon]]:w-4` задаёт размер.

## disabled

`opacity-50 cursor-not-allowed`. Для ссылок — `aria-disabled="true"`.

## loading

```tsx
<Button loading>Loading...</Button>
```

- Спиннер вместо startIcon
- Кнопка disabled
- cursor-wait
