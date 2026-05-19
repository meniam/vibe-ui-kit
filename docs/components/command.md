# Command

Примитивы командной палитры на базе `cmdk`. Используются напрямую для поиска/навигации или через `CommandDialog` — как модальную палитру.

---

## Использование

```tsx
import {
  CommandRoot,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandSeparator,
  CommandShortcut,
} from 'vibe-ui-kit'

// Встроенная палитра
<CommandRoot>
  <CommandInput placeholder="Поиск..." />
  <CommandList>
    <CommandEmpty>Ничего не найдено.</CommandEmpty>
    <CommandGroup heading="Действия">
      <CommandItem onSelect={() => console.log('new')}>
        Создать
        <CommandShortcut>⌘N</CommandShortcut>
      </CommandItem>
      <CommandItem onSelect={() => console.log('open')}>
        Открыть
        <CommandShortcut>⌘O</CommandShortcut>
      </CommandItem>
    </CommandGroup>
    <CommandSeparator />
    <CommandGroup heading="Настройки">
      <CommandItem>Профиль</CommandItem>
      <CommandItem>Выход</CommandItem>
    </CommandGroup>
  </CommandList>
</CommandRoot>
```

```tsx
import { CommandDialog, CommandInput, CommandList, CommandItem, CommandGroup } from 'vibe-ui-kit'

// Модальная палитра
const [open, setOpen] = React.useState(false)

<CommandDialog open={open} onOpenChange={setOpen}>
  <CommandInput placeholder="Введите команду..." />
  <CommandList>
    <CommandGroup heading="Страницы">
      <CommandItem onSelect={() => { navigate('/dashboard'); setOpen(false) }}>
        Дашборд
      </CommandItem>
    </CommandGroup>
  </CommandList>
</CommandDialog>
```

---

## Компоненты

| Компонент          | Описание                                            |
| ------------------ | --------------------------------------------------- |
| `CommandRoot`      | Корневой контейнер, управляет фильтрацией           |
| `CommandInput`     | Поле поиска с иконкой лупы                          |
| `CommandList`      | Прокручиваемый список (max-h-[300px])               |
| `CommandEmpty`     | Отображается когда список пуст                      |
| `CommandGroup`     | Группа пунктов с необязательным заголовком (`heading`) |
| `CommandItem`      | Пункт списка, поддерживает `onSelect`, `disabled`   |
| `CommandSeparator` | Горизонтальный разделитель между группами           |
| `CommandShortcut`  | `<span>` для отображения горячей клавиши справа     |
| `CommandDialog`    | Обёртка над `Dialog` + `CommandRoot` для палитры    |

---

## Пропсы CommandDialog

| Проп           | Тип                          | Описание                    |
| -------------- | ---------------------------- | --------------------------- |
| `open`         | `boolean`                    | Управляемое состояние       |
| `onOpenChange` | `(open: boolean) => void`    | Колбэк изменения состояния  |
| `children`     | `ReactNode`                  | Содержимое палитры          |

---

## Пропсы CommandItem

Все пропсы `cmdk` `CommandItem`, в том числе:

| Проп       | Тип                        | Описание                            |
| ---------- | -------------------------- | ----------------------------------- |
| `value`    | `string`                   | Значение для фильтрации             |
| `onSelect` | `(value: string) => void`  | Колбэк при выборе (Enter/click)     |
| `disabled` | `boolean`                  | Отключает пункт                     |
| `keywords` | `string[]`                 | Дополнительные слова для поиска     |

---

## Экспорты

```ts
import {
  CommandRoot,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandSeparator,
  CommandItem,
  CommandShortcut,
  CommandDialog,
} from 'vibe-ui-kit'
import type {
  CommandRootProps,
  CommandInputProps,
  CommandListProps,
  CommandEmptyProps,
  CommandGroupProps,
  CommandSeparatorProps,
  CommandItemProps,
  CommandShortcutProps,
  CommandDialogProps,
} from 'vibe-ui-kit'
```

---

## Смотрите также

- [combobox.md](combobox.md) — готовый Combobox на базе Command
- [dialog.md](dialog.md) — Dialog, используемый в CommandDialog
