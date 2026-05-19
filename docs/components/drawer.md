# Drawer

Выдвижная панель снизу экрана на основе [vaul](https://github.com/emilkowalski/vaul). Поддерживает drag-жест, вложенные дроуэры и кастомный хэндл.

---

## Использование

```tsx
import {
  DrawerRoot,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerFooter,
  DrawerClose,
} from 'vibe-ui-kit'
import { Button } from 'vibe-ui-kit'

// Базовое
<DrawerRoot>
  <DrawerTrigger asChild>
    <Button>Открыть</Button>
  </DrawerTrigger>
  <DrawerContent>
    <DrawerHeader>
      <DrawerTitle>Заголовок</DrawerTitle>
      <DrawerDescription>Описание панели</DrawerDescription>
    </DrawerHeader>
    <div className="p-6">Содержимое</div>
    <DrawerFooter>
      <Button variant="primary">Подтвердить</Button>
      <DrawerClose asChild>
        <Button variant="default" mode="outline">Отмена</Button>
      </DrawerClose>
    </DrawerFooter>
  </DrawerContent>
</DrawerRoot>

// Без хэндла
<DrawerContent showHandle={false}>...</DrawerContent>

// Вложенный дроуэр
<DrawerNestedRoot>
  <DrawerTrigger asChild>
    <Button>Вложенный</Button>
  </DrawerTrigger>
  <DrawerContent>...</DrawerContent>
</DrawerNestedRoot>
```

---

## Компоненты

| Компонент           | Описание                                              |
| ------------------- | ----------------------------------------------------- |
| `DrawerRoot`        | Корневой контейнер (vaul `Drawer.Root`)               |
| `DrawerTrigger`     | Триггер открытия (vaul `Drawer.Trigger`)              |
| `DrawerPortal`      | Портал для рендера (vaul `Drawer.Portal`)             |
| `DrawerClose`       | Кнопка закрытия (vaul `Drawer.Close`)                 |
| `DrawerNestedRoot`  | Корень вложенного дроуэра (vaul `Drawer.NestedRoot`)  |
| `DrawerOverlay`     | Затемняющий оверлей                                   |
| `DrawerContent`     | Панель содержимого — включает оверлей и портал        |
| `DrawerHeader`      | Шапка с `gap-1.5 p-6 pb-0`                           |
| `DrawerFooter`      | Подвал с `gap-2 p-6 pt-0`                            |
| `DrawerTitle`       | Заголовок (`text-lg font-semibold`)                   |
| `DrawerDescription` | Описание (`text-sm text-default-500`)                 |

---

## Пропсы DrawerContent

| Проп         | Тип       | По умолчанию | Описание                              |
| ------------ | --------- | ------------ | ------------------------------------- |
| `showHandle` | `boolean` | `true`       | Показывать drag-хэндл сверху панели   |
| `className`  | `string`  | —            | Дополнительные CSS-классы             |
| `children`   | `ReactNode` | —          | Содержимое панели                     |

Остальные пропсы `DrawerContent` — от vaul `Drawer.Content` (`shouldScaleBackground`, `snapPoints` и др.).

---

## Экспорты

```ts
import {
  DrawerRoot,
  DrawerTrigger,
  DrawerPortal,
  DrawerClose,
  DrawerNestedRoot,
  DrawerOverlay,
  DrawerContent,
  DrawerHeader,
  DrawerFooter,
  DrawerTitle,
  DrawerDescription,
} from 'vibe-ui-kit'

import type {
  DrawerContentProps,
  DrawerOverlayProps,
  DrawerHeaderProps,
  DrawerFooterProps,
  DrawerTitleProps,
  DrawerDescriptionProps,
} from 'vibe-ui-kit'
```

---

## Смотрите также

- [sheet.md](sheet.md) — боковая панель на основе Dialog
- [../props.md](../props.md) — общие соглашения пропсов
- `src/components/ui/Drawer/Drawer.tsx` — реализация
