# Alert

Блок уведомления с заголовком, описанием и опциональной иконкой. Поддерживает 5 семантических вариантов окраски.

## Import

```tsx
import { AlertRoot, AlertTitle, AlertDescription } from 'vibe-ui-kit'
import type { AlertVariant, AlertRootProps } from 'vibe-ui-kit'
```

## Usage

```tsx
// Базовое использование
<AlertRoot>
  <AlertTitle>Заголовок</AlertTitle>
  <AlertDescription>Текст уведомления</AlertDescription>
</AlertRoot>

// С семантическим вариантом
<AlertRoot variant="success">
  <AlertTitle>Готово</AlertTitle>
  <AlertDescription>Данные сохранены</AlertDescription>
</AlertRoot>

// С иконкой — SVG автоматически позиционируется слева
<AlertRoot variant="warning">
  <TriangleAlertIcon />
  <AlertTitle>Внимание</AlertTitle>
  <AlertDescription>Проверьте данные</AlertDescription>
</AlertRoot>
```

## Props

| Компонент | Проп | Тип | По умолчанию | Описание |
|-----------|------|-----|--------------|----------|
| AlertRoot | `variant` | `AlertVariant` | `'default'` | Цвет уведомления |
| AlertRoot | `className` | `string` | — | Дополнительные классы |
| AlertRoot | `children` | `ReactNode` | — | Содержимое |
| AlertTitle | — | `HTMLHeadingElement` | — | Рендерится как `<h5>` |
| AlertDescription | — | `HTMLDivElement` | — | Рендерится как `<div>` |

**Варианты `variant`:** `default` | `info` | `success` | `warning` | `danger`

## Examples

```tsx
// Уведомление об ошибке с кнопкой действия
<AlertRoot variant="danger">
  <XCircleIcon />
  <AlertTitle>Ошибка соединения</AlertTitle>
  <AlertDescription>
    Не удалось подключиться к серверу.
    <button onClick={retry} className="ml-2 underline">Повторить</button>
  </AlertDescription>
</AlertRoot>

// Информационное уведомление без заголовка
<AlertRoot variant="info">
  <InfoIcon />
  <AlertDescription>
    Новая версия доступна. <a href="/changelog">Что нового?</a>
  </AlertDescription>
</AlertRoot>
```
