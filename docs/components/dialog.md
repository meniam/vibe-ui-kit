# Dialog

Модальное окно поверх оверлея. Построено на `@radix-ui/react-dialog`. Поддерживает размеры, встроенную кнопку закрытия, заголовок, описание и футер.

---

## Использование

```tsx
import {
  DialogRoot,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from 'vibe-ui-kit'
import { Button } from 'vibe-ui-kit'

// Базовое
<DialogRoot>
  <DialogTrigger asChild>
    <Button>Открыть</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Подтверждение</DialogTitle>
      <DialogDescription>Вы уверены? Это действие необратимо.</DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <DialogClose asChild>
        <Button variant="default" mode="outline">Отмена</Button>
      </DialogClose>
      <Button variant="danger">Удалить</Button>
    </DialogFooter>
  </DialogContent>
</DialogRoot>
```

```tsx
// Размеры
<DialogContent size="sm">...</DialogContent>
<DialogContent size="lg">...</DialogContent>
<DialogContent size="full">...</DialogContent>

// Без кнопки ×
<DialogContent showClose={false}>...</DialogContent>

// Управляемое состояние
const [open, setOpen] = React.useState(false)

<DialogRoot open={open} onOpenChange={setOpen}>
  <DialogContent>...</DialogContent>
</DialogRoot>
```

---

## Компоненты

| Компонент            | Описание                                                      |
| -------------------- | ------------------------------------------------------------- |
| `DialogRoot`         | Корневой провайдер (Radix `Root`), управляет состоянием       |
| `DialogTrigger`      | Элемент-триггер (Radix `Trigger`), поддерживает `asChild`     |
| `DialogContent`      | Основная панель: оверлей + контент + кнопка ×                 |
| `DialogOverlay`      | Полупрозрачный фон (`bg-black/50`)                            |
| `DialogHeader`       | Обёртка для `DialogTitle` + `DialogDescription`               |
| `DialogTitle`        | Заголовок диалога (Radix `Title`, доступность)                |
| `DialogDescription`  | Описание диалога (Radix `Description`, доступность)           |
| `DialogFooter`       | Строка кнопок: колонка на мобильном, строка на desktop        |
| `DialogClose`        | Кнопка закрытия (Radix `Close`), поддерживает `asChild`       |
| `DialogPortal`       | Radix `Portal` для ручного управления mount-точкой            |

---

## Пропсы DialogContent

| Проп        | Тип                                     | По умолчанию | Описание                            |
| ----------- | --------------------------------------- | ------------ | ----------------------------------- |
| `size`      | `'sm' \| 'md' \| 'lg' \| 'xl' \| 'full'` | `'md'`       | Максимальная ширина панели          |
| `showClose` | `boolean`                               | `true`       | Показывать кнопку × в правом углу   |
| `className` | `string`                                | —            | Дополнительные классы               |

---

## size

| size   | max-width  | Применение                        |
| ------ | ---------- | --------------------------------- |
| `sm`   | max-w-sm   | Подтверждения, короткие формы     |
| `md`   | max-w-lg   | Стандартные формы                 |
| `lg`   | max-w-2xl  | Расширенные формы, таблицы        |
| `xl`   | max-w-4xl  | Детальные панели                  |
| `full` | 95vw/95vh  | Полноэкранный контент с прокруткой |

---

## Экспорты

```ts
import {
  DialogRoot,
  DialogTrigger,
  DialogPortal,
  DialogClose,
  DialogOverlay,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
} from 'vibe-ui-kit'
import type {
  DialogContentProps,
  DialogOverlayProps,
  DialogHeaderProps,
  DialogFooterProps,
  DialogTitleProps,
  DialogDescriptionProps,
} from 'vibe-ui-kit'
```

---

## Смотрите также

- [command.md](command.md) — `CommandDialog` использует `DialogContent` внутри
- [../props.md](../props.md) — variant, mode, size, disabled, icons
