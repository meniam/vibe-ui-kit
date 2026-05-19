# ContextMenu

Контекстное меню, появляющееся по правому клику. Построено на `@radix-ui/react-context-menu`. Поддерживает вложенные подменю, чекбоксы, радио-группы и горячие клавиши.

---

## Использование

```tsx
import {
  ContextMenuRoot,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuLabel,
  ContextMenuSub,
  ContextMenuSubTrigger,
  ContextMenuSubContent,
} from 'vibe-ui-kit'

// Базовое
<ContextMenuRoot>
  <ContextMenuTrigger className="flex h-24 w-48 items-center justify-center rounded border border-dashed">
    Правый клик
  </ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem onSelect={() => console.log('open')}>
      Открыть
      <ContextMenuShortcut>⌘O</ContextMenuShortcut>
    </ContextMenuItem>
    <ContextMenuItem onSelect={() => console.log('copy')}>
      Копировать
      <ContextMenuShortcut>⌘C</ContextMenuShortcut>
    </ContextMenuItem>
    <ContextMenuSeparator />
    <ContextMenuItem variant="destructive" onSelect={() => console.log('delete')}>
      Удалить
    </ContextMenuItem>
  </ContextMenuContent>
</ContextMenuRoot>
```

```tsx
// Вложенное подменю
<ContextMenuRoot>
  <ContextMenuTrigger>...</ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuLabel>Действия</ContextMenuLabel>
    <ContextMenuItem>Редактировать</ContextMenuItem>
    <ContextMenuSub>
      <ContextMenuSubTrigger>Поделиться</ContextMenuSubTrigger>
      <ContextMenuSubContent>
        <ContextMenuItem>По ссылке</ContextMenuItem>
        <ContextMenuItem>По email</ContextMenuItem>
      </ContextMenuSubContent>
    </ContextMenuSub>
  </ContextMenuContent>
</ContextMenuRoot>
```

```tsx
import {
  ContextMenuRoot,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuCheckboxItem,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
} from 'vibe-ui-kit'

// Чекбоксы и радио
<ContextMenuRoot>
  <ContextMenuTrigger>...</ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuCheckboxItem checked={showGrid} onCheckedChange={setShowGrid}>
      Сетка
    </ContextMenuCheckboxItem>
    <ContextMenuSeparator />
    <ContextMenuRadioGroup value={view} onValueChange={setView}>
      <ContextMenuRadioItem value="list">Список</ContextMenuRadioItem>
      <ContextMenuRadioItem value="grid">Плитка</ContextMenuRadioItem>
    </ContextMenuRadioGroup>
  </ContextMenuContent>
</ContextMenuRoot>
```

---

## Компоненты

| Компонент                  | Описание                                                  |
| -------------------------- | --------------------------------------------------------- |
| `ContextMenuRoot`          | Корневой провайдер (Radix `Root`)                         |
| `ContextMenuTrigger`       | Зона правого клика (Radix `Trigger`)                      |
| `ContextMenuContent`       | Панель меню с анимацией входа/выхода                      |
| `ContextMenuItem`          | Пункт меню; поддерживает `variant` и `inset`              |
| `ContextMenuCheckboxItem`  | Пункт с чекбоксом                                         |
| `ContextMenuRadioGroup`    | Контейнер радио-группы (Radix `RadioGroup`)               |
| `ContextMenuRadioItem`     | Пункт радио-группы                                        |
| `ContextMenuLabel`         | Некликабельный заголовок группы                           |
| `ContextMenuSeparator`     | Горизонтальный разделитель                                |
| `ContextMenuShortcut`      | `<span>` для горячей клавиши справа                       |
| `ContextMenuSub`           | Контейнер подменю (Radix `Sub`)                           |
| `ContextMenuSubTrigger`    | Триггер подменю, автоматически добавляет `›`              |
| `ContextMenuSubContent`    | Панель подменю                                            |
| `ContextMenuGroup`         | Группа пунктов (Radix `Group`)                            |
| `ContextMenuPortal`        | Radix `Portal` для ручного управления mount-точкой        |

---

## Пропсы ContextMenuItem

| Проп        | Тип                          | По умолчанию  | Описание                                 |
| ----------- | ---------------------------- | ------------- | ---------------------------------------- |
| `variant`   | `'default' \| 'destructive'` | `'default'`   | `destructive` — красный цвет и hover     |
| `inset`     | `boolean`                    | `false`       | Добавляет `pl-7` для выравнивания с иконками |
| `disabled`  | `boolean`                    | —             | Отключает пункт                          |
| `onSelect`  | `(event: Event) => void`     | —             | Колбэк при выборе пункта                 |

---

## Пропсы ContextMenuLabel / ContextMenuSubTrigger

| Проп    | Тип       | По умолчанию | Описание                       |
| ------- | --------- | ------------ | ------------------------------ |
| `inset` | `boolean` | `false`      | Отступ `pl-7` для выравнивания |

---

## Экспорты

```ts
import {
  ContextMenuRoot,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuCheckboxItem,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubTrigger,
  ContextMenuSubContent,
  ContextMenuGroup,
  ContextMenuPortal,
} from 'vibe-ui-kit'
import type {
  ContextMenuContentProps,
  ContextMenuItemProps,
  ContextMenuCheckboxItemProps,
  ContextMenuRadioItemProps,
  ContextMenuLabelProps,
  ContextMenuSeparatorProps,
  ContextMenuShortcutProps,
  ContextMenuSubTriggerProps,
  ContextMenuSubContentProps,
} from 'vibe-ui-kit'
```

---

## Смотрите также

- [../props.md](../props.md) — variant, mode, size, disabled, icons
