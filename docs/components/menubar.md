# Menubar

Горизонтальная строка меню в стиле десктопных приложений (Файл / Правка / Вид…). Построена на `@radix-ui/react-menubar`, поддерживает подменю, чекбоксы, радио-группы и клавиатурную навигацию.

---

## Использование

```tsx
import {
  MenubarRoot,
  MenubarMenu,
  MenubarTrigger,
  MenubarContent,
  MenubarItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubTrigger,
  MenubarSubContent,
  MenubarCheckboxItem,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarLabel,
} from 'vibe-ui-kit'

// Базовая строка меню
<MenubarRoot>
  <MenubarMenu>
    <MenubarTrigger>Файл</MenubarTrigger>
    <MenubarContent>
      <MenubarItem>
        Новый <MenubarShortcut>⌘N</MenubarShortcut>
      </MenubarItem>
      <MenubarItem>
        Открыть <MenubarShortcut>⌘O</MenubarShortcut>
      </MenubarItem>
      <MenubarSeparator />
      <MenubarItem variant="destructive">Удалить</MenubarItem>
    </MenubarContent>
  </MenubarMenu>

  <MenubarMenu>
    <MenubarTrigger>Правка</MenubarTrigger>
    <MenubarContent>
      <MenubarLabel>Буфер обмена</MenubarLabel>
      <MenubarItem inset>
        Копировать <MenubarShortcut>⌘C</MenubarShortcut>
      </MenubarItem>
      <MenubarSeparator />
      {/* Подменю */}
      <MenubarSub>
        <MenubarSubTrigger inset>Поделиться</MenubarSubTrigger>
        <MenubarSubContent>
          <MenubarItem>Email</MenubarItem>
          <MenubarItem>Telegram</MenubarItem>
        </MenubarSubContent>
      </MenubarSub>
    </MenubarContent>
  </MenubarMenu>
</MenubarRoot>

// Чекбокс-пункты
<MenubarContent>
  <MenubarCheckboxItem checked={showGrid} onCheckedChange={setShowGrid}>
    Сетка
  </MenubarCheckboxItem>
</MenubarContent>

// Радио-группа
<MenubarContent>
  <MenubarRadioGroup value={theme} onValueChange={setTheme}>
    <MenubarRadioItem value="light">Светлая</MenubarRadioItem>
    <MenubarRadioItem value="dark">Тёмная</MenubarRadioItem>
  </MenubarRadioGroup>
</MenubarContent>
```

---

## Компоненты

| Компонент                | Описание                                                    |
| ------------------------ | ----------------------------------------------------------- |
| `MenubarRoot`            | Корневой контейнер строки меню                              |
| `MenubarMenu`            | Группа: один триггер + один контент (Radix primitive)       |
| `MenubarTrigger`         | Кнопка раскрытия меню в строке                             |
| `MenubarContent`         | Выпадающая панель (рендерится через Portal)                 |
| `MenubarItem`            | Обычный пункт меню                                          |
| `MenubarCheckboxItem`    | Пункт с галочкой (toggle)                                   |
| `MenubarRadioGroup`      | Контейнер для радио-пунктов (Radix primitive)               |
| `MenubarRadioItem`       | Радио-пункт (выбор одного из группы)                        |
| `MenubarLabel`           | Некликабельный заголовок группы пунктов                     |
| `MenubarSeparator`       | Горизонтальный разделитель                                  |
| `MenubarShortcut`        | Правовыровненный текст горячей клавиши                      |
| `MenubarSub`             | Контейнер подменю (Radix primitive)                         |
| `MenubarSubTrigger`      | Пункт, раскрывающий подменю (добавляет шеврон →)            |
| `MenubarSubContent`      | Панель подменю (рендерится через Portal)                    |
| `MenubarPortal`          | Radix Portal (ре-экспорт)                                   |

---

## Пропсы MenubarItem

| Проп      | Тип                           | По умолчанию | Описание                          |
| --------- | ----------------------------- | ------------ | --------------------------------- |
| `inset`   | `boolean`                     | `false`      | Отступ слева (выравнивание с иконками) |
| `variant` | `'default' \| 'destructive'`  | `'default'`  | `destructive` — красный цвет      |
| `disabled`| `boolean`                     | —            | Radix: `data-[disabled]` opacity  |

---

## Пропсы MenubarSubTrigger / MenubarLabel

| Проп    | Тип       | По умолчанию | Описание                               |
| ------- | --------- | ------------ | -------------------------------------- |
| `inset` | `boolean` | `false`      | Отступ слева для выравнивания с иконками |

---

## Пропсы MenubarContent

| Проп          | Тип     | По умолчанию | Описание                   |
| ------------- | ------- | ------------ | -------------------------- |
| `align`       | `string`| `'start'`    | Выравнивание относительно триггера |
| `alignOffset` | `number`| `-4`         | Смещение по оси выравнивания |
| `sideOffset`  | `number`| `8`          | Отступ от триггера по вертикали |

---

## Экспорты

```ts
import {
  MenubarRoot, MenubarMenu, MenubarPortal, MenubarSub, MenubarRadioGroup,
  MenubarTrigger, MenubarContent, MenubarItem, MenubarCheckboxItem,
  MenubarRadioItem, MenubarLabel, MenubarSeparator, MenubarShortcut,
  MenubarSubTrigger, MenubarSubContent,
} from 'vibe-ui-kit'

import type {
  MenubarRootProps, MenubarTriggerProps, MenubarContentProps,
  MenubarItemProps, MenubarCheckboxItemProps, MenubarRadioItemProps,
  MenubarLabelProps, MenubarSeparatorProps, MenubarShortcutProps,
  MenubarSubTriggerProps, MenubarSubContentProps,
} from 'vibe-ui-kit'

// tv()-конфиги для расширения
import {
  menubarRoot, menubarTrigger, menubarContent, menubarItem,
  menubarCheckboxItem, menubarRadioItem, menubarLabel, menubarSeparator,
  menubarShortcut, menubarSubTrigger, menubarSubContent, menubarItemIndicator,
} from 'vibe-ui-kit'
```

---

## Смотрите также

- [../props.md](../props.md) — variant, mode, size, disabled, icons
- `src/components/ui/Menubar/Menubar.tsx` — реализация
- [@radix-ui/react-menubar](https://www.radix-ui.com/primitives/docs/components/menubar) — документация примитива
