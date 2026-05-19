# AlertDialog

Модальный диалог подтверждения на основе `@radix-ui/react-dialog`. Блокирует взаимодействие с остальным UI до принятия решения. Используется для деструктивных и необратимых действий.

---

## Использование

```tsx
import {
  AlertDialogRoot,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogAction,
  AlertDialogCancel,
} from 'vibe-ui-kit'
import { Button } from 'vibe-ui-kit'

<AlertDialogRoot>
  <AlertDialogTrigger asChild>
    <Button variant="danger" mode="outline">Удалить аккаунт</Button>
  </AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Вы уверены?</AlertDialogTitle>
      <AlertDialogDescription>
        Это действие нельзя отменить. Аккаунт будет удалён навсегда, а все данные — уничтожены.
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel asChild>
        <Button variant="default" mode="outline">Отмена</Button>
      </AlertDialogCancel>
      <AlertDialogAction asChild>
        <Button variant="danger">Удалить</Button>
      </AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialogRoot>
```

---

## Компоненты

| Компонент                   | Описание                                                      |
| --------------------------- | ------------------------------------------------------------- |
| `AlertDialogRoot`           | Корень — управляет состоянием открытия                        |
| `AlertDialogTrigger`        | Элемент-триггер. `asChild` передаёт управление дочернему      |
| `AlertDialogPortal`         | Портал для рендера вне DOM-дерева                             |
| `AlertDialogOverlay`        | Затемнённый оверлей поверх контента                           |
| `AlertDialogContent`        | Панель диалога (включает оверлей и портал автоматически)      |
| `AlertDialogHeader`         | Контейнер заголовка (`flex-col gap-2 mb-4`)                   |
| `AlertDialogFooter`         | Контейнер кнопок (`justify-end`, колонка на мобильных)        |
| `AlertDialogTitle`          | Заголовок диалога (`text-lg font-semibold`)                   |
| `AlertDialogDescription`    | Описание (`text-sm text-default-500`)                         |
| `AlertDialogAction`         | Алиас `RadixAlertDialog.Close` — кнопка подтверждения         |
| `AlertDialogCancel`         | Алиас `RadixAlertDialog.Close` — кнопка отмены                |

`AlertDialogContent` автоматически рендерит `AlertDialogOverlay` и `AlertDialogPortal` — отдельно подключать не нужно.

---

## Пропсы AlertDialogContent

Принимает все пропсы `@radix-ui/react-dialog` `Content`. Ключевые:

| Проп          | Тип        | Описание                                  |
| ------------- | ---------- | ----------------------------------------- |
| `className`   | `string`   | Дополнительные CSS-классы                 |
| `children`    | `ReactNode`| Содержимое панели                         |
| `onOpenAutoFocus` | `(e) => void` | Фокус при открытии                 |
| `onEscapeKeyDown` | `(e) => void` | Нажатие Escape                     |

---

## Анимации

Оверлей и контент анимируются через Tailwind-анимации `animate-in` / `animate-out`:

- Оверлей: `fade-in-0` / `fade-out-0`
- Контент: `fade` + `zoom-in-95` / `zoom-out-95` + `slide-in-from-top-[48%]`

---

## Экспорты

```ts
import {
  AlertDialogRoot,
  AlertDialogTrigger,
  AlertDialogPortal,
  AlertDialogOverlay,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogAction,
  AlertDialogCancel,
} from 'vibe-ui-kit'

import type {
  AlertDialogOverlayProps,
  AlertDialogContentProps,
  AlertDialogHeaderProps,
  AlertDialogFooterProps,
  AlertDialogTitleProps,
  AlertDialogDescriptionProps,
} from 'vibe-ui-kit'

// tv()-конфиги для расширения
import {
  alertDialogOverlay,
  alertDialogContent,
  alertDialogHeader,
  alertDialogFooter,
  alertDialogTitle,
  alertDialogDescription,
} from 'vibe-ui-kit'
```

---

## Смотрите также

- [../props.md](../props.md) — variant, mode, size
- [button.md](button.md) — Button для триггера и кнопок действий
- `src/components/ui/AlertDialog/AlertDialog.tsx` — реализация
