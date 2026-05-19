# Toast

Уведомление поверх контента. Построено на Radix UI Toast. Включает семь подкомпонентов: провайдер, вьюпорт, корень, заголовок, описание, действие и кнопку закрытия.

---

## Использование

```tsx
import {
  ToastProvider,
  ToastViewport,
  Toast,
  ToastTitle,
  ToastDescription,
  ToastAction,
  ToastClose,
} from 'vibe-ui-kit'

// Обязательная обёртка — один раз в корне приложения
<ToastProvider>
  {/* ... */}
  <ToastViewport />
</ToastProvider>

// Базовый тост
<Toast open={open} onOpenChange={setOpen}>
  <ToastTitle>Сохранено</ToastTitle>
  <ToastDescription>Изменения успешно применены.</ToastDescription>
  <ToastClose />
</Toast>

// С вариантом и действием
<Toast variant="danger" open={open} onOpenChange={setOpen}>
  <ToastTitle>Ошибка</ToastTitle>
  <ToastDescription>Не удалось сохранить файл.</ToastDescription>
  <ToastAction altText="Повторить" onClick={retry}>Повторить</ToastAction>
  <ToastClose />
</Toast>

// Информационный
<Toast variant="info">
  <ToastTitle>Новое обновление</ToastTitle>
  <ToastClose />
</Toast>
```

---

## Пропсы

### Toast (корень)

| Проп        | Тип            | По умолчанию | Описание                          |
| ----------- | -------------- | ------------ | --------------------------------- |
| `variant`   | `ToastVariant` | `'default'`  | Цветовая схема уведомления        |
| `open`      | `boolean`      | —            | Управляемое состояние             |
| `onOpenChange` | `(open: boolean) => void` | — | Колбэк изменения состояния |
| `duration`  | `number`       | `5000`       | Время показа (мс)                 |
| `className` | `string`       | —            | Дополнительные CSS-классы         |

### ToastAction

| Проп      | Тип      | Описание                                            |
| --------- | -------- | --------------------------------------------------- |
| `altText` | `string` | Обязательно: текст для screen readers               |

Все остальные подкомпоненты принимают стандартные HTML-атрибуты своего элемента + `className`.

---

## variant

| variant   | Использование                              |
| --------- | ------------------------------------------ |
| `default` | Нейтральное уведомление                    |
| `success` | Успешное действие                          |
| `warning` | Предупреждение                             |
| `danger`  | Ошибка или деструктивное событие           |
| `info`    | Информационное сообщение                   |

---

## Подкомпоненты

| Компонент          | Описание                                                       |
| ------------------ | -------------------------------------------------------------- |
| `ToastProvider`    | Контекст-провайдер Radix; один на приложение                   |
| `ToastViewport`    | Контейнер с fixed-позиционированием (правый нижний угол экрана) |
| `Toast`            | Корневой элемент уведомления с вариантами и анимацией          |
| `ToastTitle`       | Заголовок (font-semibold)                                      |
| `ToastDescription` | Текст описания (opacity-90)                                    |
| `ToastAction`      | Кнопка действия с обязательным `altText`                       |
| `ToastClose`       | Кнопка закрытия × (появляется при hover по группе)             |

---

## Анимация

Тост использует Radix data-атрибуты:
- **Открытие** — `slide-in-from-top-full` (мобайл) / `slide-in-from-bottom-full` (sm+)
- **Закрытие** — `fade-out-80 slide-out-to-right-full`
- **Свайп** — поддержка gesture dismiss через `data-[swipe=end]`

---

## Экспорты

```ts
import {
  ToastProvider,
  ToastViewport,
  Toast,
  ToastTitle,
  ToastDescription,
  ToastAction,
  ToastClose,
} from 'vibe-ui-kit'
import type {
  ToastProps,
  ToastViewportProps,
  ToastTitleProps,
  ToastDescriptionProps,
  ToastActionProps,
  ToastCloseProps,
  ToastVariant,
} from 'vibe-ui-kit'
```

---

## Смотрите также

- [../colors.md](../colors.md) — цветовая палитра
- `src/components/ui/Toast/Toast.tsx` — реализация
