# Alert

Блок уведомления с заголовком и описанием. Поддерживает пять вариантов семантической окраски и опциональную SVG-иконку.

---

## Использование

```tsx
import { AlertRoot, AlertTitle, AlertDescription } from 'vibe-ui-kit'

// Базовое
<AlertRoot>
  <AlertTitle>Заголовок</AlertTitle>
  <AlertDescription>Текст уведомления.</AlertDescription>
</AlertRoot>

// С вариантом
<AlertRoot variant="success">
  <AlertTitle>Готово</AlertTitle>
  <AlertDescription>Данные успешно сохранены.</AlertDescription>
</AlertRoot>

<AlertRoot variant="danger">
  <AlertTitle>Ошибка</AlertTitle>
  <AlertDescription>Не удалось выполнить операцию.</AlertDescription>
</AlertRoot>

// С иконкой (SVG располагается абсолютно left-4 top-4, контент сдвигается pl-7)
<AlertRoot variant="warning">
  <TriangleAlertIcon />
  <AlertTitle>Внимание</AlertTitle>
  <AlertDescription>Проверьте введённые данные.</AlertDescription>
</AlertRoot>
```

---

## Пропсы

### AlertRoot

| Проп        | Тип            | По умолчанию | Описание                    |
| ----------- | -------------- | ------------ | --------------------------- |
| `variant`   | `AlertVariant` | `'default'`  | Цвет и семантика уведомления|
| `className` | `string`       | —            | Дополнительные CSS-классы   |
| `children`  | `ReactNode`    | —            | Содержимое                  |

### AlertTitle

Рендерится как `<h5>`. Принимает все пропсы `HTMLHeadingElement`.

### AlertDescription

Рендерится как `<div>`. Принимает все пропсы `HTMLDivElement`.

---

## variant — цвет

| variant   | Использование                        |
| --------- | ------------------------------------ |
| `default` | Нейтральное информационное сообщение |
| `info`    | Подсказка, справочная информация     |
| `success` | Успешное завершение операции         |
| `warning` | Предупреждение, требует внимания     |
| `danger`  | Ошибка, критическое состояние        |

---

## Иконки

SVG, помещённый напрямую в `AlertRoot`, автоматически позиционируется (`absolute left-4 top-4`, `h-4 w-4`). Цвет иконки задаётся через compound variant текущего `variant`. Контент (`AlertTitle`, `AlertDescription`) получает `pl-7` для отступа от иконки.

---

## Экспорты

```ts
import { AlertRoot, AlertTitle, AlertDescription } from 'vibe-ui-kit'
import type { AlertRootProps, AlertTitleProps, AlertDescriptionProps } from 'vibe-ui-kit'
import type { AlertVariant } from 'vibe-ui-kit'

// tv()-конфиги для расширения
import { alertRoot, alertTitle, alertDescription } from 'vibe-ui-kit'
```

---

## Смотрите также

- [../props.md](../props.md) — variant, mode, size, disabled, icons
- [../colors.md](../colors.md) — цветовая палитра
- `src/components/ui/Alert/Alert.tsx` — реализация
