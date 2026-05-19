# Sheet

Боковая (или верхняя/нижняя) выдвижная панель на основе [@radix-ui/react-dialog](https://www.radix-ui.com/docs/primitives/components/dialog). Поддерживает четыре стороны появления с анимацией slide.

---

## Использование

```tsx
import {
  SheetRoot,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
  SheetClose,
} from 'vibe-ui-kit'
import { Button } from 'vibe-ui-kit'

// Базовое (справа)
<SheetRoot>
  <SheetTrigger asChild>
    <Button>Открыть панель</Button>
  </SheetTrigger>
  <SheetContent>
    <SheetHeader>
      <SheetTitle>Редактирование</SheetTitle>
      <SheetDescription>Измените данные и сохраните</SheetDescription>
    </SheetHeader>
    <div className="p-6">Содержимое</div>
    <SheetFooter>
      <Button variant="primary">Сохранить</Button>
      <SheetClose asChild>
        <Button variant="default" mode="outline">Отмена</Button>
      </SheetClose>
    </SheetFooter>
  </SheetContent>
</SheetRoot>

// Слева
<SheetContent side="left">...</SheetContent>

// Снизу, без крестика
<SheetContent side="bottom" showClose={false}>...</SheetContent>
```

---

## Компоненты

| Компонент          | Описание                                                    |
| ------------------ | ----------------------------------------------------------- |
| `SheetRoot`        | Корневой контейнер (Radix `Dialog.Root`)                    |
| `SheetTrigger`     | Триггер открытия (Radix `Dialog.Trigger`)                   |
| `SheetPortal`      | Портал для рендера (Radix `Dialog.Portal`)                  |
| `SheetClose`       | Кнопка закрытия (Radix `Dialog.Close`)                      |
| `SheetOverlay`     | Затемняющий оверлей с fade-анимацией                        |
| `SheetContent`     | Панель содержимого — включает оверлей, портал и крестик     |
| `SheetHeader`      | Шапка с `gap-1.5 p-6 pb-0`                                 |
| `SheetFooter`      | Подвал, на мобиле — колонка, на sm+ — строка справа        |
| `SheetTitle`       | Заголовок (`text-lg font-semibold`)                         |
| `SheetDescription` | Описание (`text-sm text-default-500`)                       |

---

## Пропсы SheetContent

| Проп        | Тип         | По умолчанию | Описание                                       |
| ----------- | ----------- | ------------ | ---------------------------------------------- |
| `side`      | `SheetSide` | `'right'`    | Сторона появления панели                       |
| `showClose` | `boolean`   | `true`       | Показывать кнопку × в правом верхнем углу      |
| `className` | `string`    | —            | Дополнительные CSS-классы                      |
| `children`  | `ReactNode` | —            | Содержимое панели                              |

Остальные пропсы — от Radix `Dialog.Content` (`onOpenAutoFocus`, `onInteractOutside` и др.).

---

## side — сторона появления

| side     | Описание                                      |
| -------- | --------------------------------------------- |
| `right`  | Справа, `w-3/4 sm:max-w-sm`, slide от правого края |
| `left`   | Слева, `w-3/4 sm:max-w-sm`, slide от левого края  |
| `top`    | Сверху, полная ширина, slide сверху           |
| `bottom` | Снизу, полная ширина, slide снизу             |

---

## Экспорты

```ts
import {
  SheetRoot,
  SheetTrigger,
  SheetPortal,
  SheetClose,
  SheetOverlay,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
} from 'vibe-ui-kit'

import type {
  SheetContentProps,
  SheetOverlayProps,
  SheetHeaderProps,
  SheetFooterProps,
  SheetTitleProps,
  SheetDescriptionProps,
  SheetSide,
} from 'vibe-ui-kit'
```

`sheetContent` и другие `tv()`-конфиги:

```ts
import {
  sheetContent,
  sheetOverlay,
  sheetHeader,
  sheetFooter,
  sheetTitle,
  sheetDescription,
  sheetClose,
} from 'vibe-ui-kit'
```

---

## Смотрите также

- [drawer.md](drawer.md) — выдвижная панель снизу с drag-жестом (vaul)
- [../props.md](../props.md) — общие соглашения пропсов
- `src/components/ui/Sheet/Sheet.tsx` — реализация
