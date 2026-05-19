# DropdownMenu

Выпадающее меню на базе Radix UI Dropdown Menu с поддержкой пунктов, чекбоксов, радио-групп, подменю, разделителей и горячих клавиш.

---

## Использование

```tsx
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuLabel,
} from 'vibe-ui-kit'

// Базовое
<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button mode="outline">Действия</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuLabel>Файл</DropdownMenuLabel>
    <DropdownMenuItem>
      Редактировать
      <DropdownMenuShortcut>⌘E</DropdownMenuShortcut>
    </DropdownMenuItem>
    <DropdownMenuItem variant="destructive">Удалить</DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuItem>Настройки</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>

// С чекбоксами
<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button>Вид</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuCheckboxItem checked={showGrid} onCheckedChange={setShowGrid}>
      Сетка
    </DropdownMenuCheckboxItem>
    <DropdownMenuCheckboxItem checked={showRuler} onCheckedChange={setShowRuler}>
      Линейка
    </DropdownMenuCheckboxItem>
  </DropdownMenuContent>
</DropdownMenu>

// С радио-группой
<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button>Сортировка</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuRadioGroup value={sort} onValueChange={setSort}>
      <DropdownMenuRadioItem value="name">По имени</DropdownMenuRadioItem>
      <DropdownMenuRadioItem value="date">По дате</DropdownMenuRadioItem>
    </DropdownMenuRadioGroup>
  </DropdownMenuContent>
</DropdownMenu>

// Подменю
<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button>Меню</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuSub>
      <DropdownMenuSubTrigger>Экспорт</DropdownMenuSubTrigger>
      <DropdownMenuSubContent>
        <DropdownMenuItem>PDF</DropdownMenuItem>
        <DropdownMenuItem>CSV</DropdownMenuItem>
      </DropdownMenuSubContent>
    </DropdownMenuSub>
  </DropdownMenuContent>
</DropdownMenu>
```

---

## Компоненты и пропсы

### DropdownMenuContent

| Проп         | Тип                                     | По умолчанию | Описание                          |
| ------------ | --------------------------------------- | ------------ | --------------------------------- |
| `align`      | `'start' \| 'center' \| 'end'`          | `'start'`    | Выравнивание панели               |
| `sideOffset` | `number`                                | `4`          | Отступ от триггера (px)           |
| `className`  | `string`                                | —            | Дополнительные CSS-классы         |

Автоматически оборачивается в `Portal`.

### DropdownMenuItem

| Проп       | Тип                            | По умолчанию  | Описание                            |
| ---------- | ------------------------------ | ------------- | ----------------------------------- |
| `variant`  | `'default' \| 'destructive'`   | `'default'`   | `destructive` — красный цвет текста |
| `inset`    | `boolean`                      | —             | Отступ слева как у пункта с иконкой |
| `disabled` | `boolean`                      | `false`       | Отключает пункт меню                |

### DropdownMenuCheckboxItem

| Проп              | Тип                                        | По умолчанию | Описание                    |
| ----------------- | ------------------------------------------ | ------------ | --------------------------- |
| `checked`         | `boolean \| 'indeterminate'`               | —            | Состояние чекбокса          |
| `onCheckedChange` | `(checked: boolean) => void`               | —            | Обработчик смены состояния  |
| `inset`           | `boolean`                                  | —            | Отступ слева                |

### DropdownMenuRadioItem

| Проп    | Тип      | По умолчанию | Описание           |
| ------- | -------- | ------------ | ------------------ |
| `value` | `string` | —            | Значение пункта    |
| `inset` | `boolean`| —            | Отступ слева       |

### DropdownMenuLabel

| Проп    | Тип      | По умолчанию | Описание    |
| ------- | -------- | ------------ | ----------- |
| `inset` | `boolean`| —            | Отступ слева|

### Реэкспорты Radix (без кастомных пропсов)

| Компонент               | Описание                                        |
| ----------------------- | ----------------------------------------------- |
| `DropdownMenu`          | Корневой компонент, управляет состоянием        |
| `DropdownMenuTrigger`   | Элемент-триггер, поддерживает `asChild`         |
| `DropdownMenuPortal`    | Портал для рендера вне DOM-дерева               |
| `DropdownMenuGroup`     | Группировка пунктов                             |
| `DropdownMenuRadioGroup`| Группа радио-пунктов, принимает `value`/`onValueChange` |
| `DropdownMenuSub`       | Корень подменю                                  |
| `DropdownMenuSubTrigger`| Триггер подменю, автоматически добавляет шеврон |
| `DropdownMenuSubContent`| Панель подменю                                  |
| `DropdownMenuSeparator` | Горизонтальный разделитель                      |
| `DropdownMenuShortcut`  | Текст горячей клавиши, выравнивается вправо     |

---

## Экспорты

```ts
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuGroup,
  DropdownMenuPortal,
} from 'vibe-ui-kit'

import type {
  DropdownMenuContentProps,
  DropdownMenuItemProps,
  DropdownMenuCheckboxItemProps,
  DropdownMenuRadioItemProps,
  DropdownMenuLabelProps,
  DropdownMenuSeparatorProps,
  DropdownMenuShortcutProps,
  DropdownMenuSubTriggerProps,
  DropdownMenuSubContentProps,
} from 'vibe-ui-kit'
```

---

## Смотрите также

- [../props.md](../props.md) — variant, mode, size, disabled, icons
- `src/components/ui/DropdownMenu/DropdownMenu.tsx` — реализация
