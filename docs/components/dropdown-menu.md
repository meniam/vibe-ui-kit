# DropdownMenu

Выпадающее меню на базе Radix UI. Поддерживает пункты, чекбоксы, радио-группы, подменю, разделители и горячие клавиши.

## Import

```tsx
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
} from 'vibe-ui-kit'
```

## Usage

```tsx
<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button mode="outline">Меню</Button>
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
```

## Props

### DropdownMenuContent

| Проп | Тип | По умолчанию | Описание |
|------|-----|--------------|----------|
| `align` | `'start' \| 'center' \| 'end'` | `'start'` | Выравнивание панели |
| `sideOffset` | `number` | `4` | Отступ от триггера (px) |
| `className` | `string` | — | Дополнительные CSS-классы |

### DropdownMenuItem

| Проп | Тип | По умолчанию | Описание |
|------|-----|--------------|----------|
| `variant` | `'default' \| 'destructive'` | `'default'` | `destructive` — красный цвет |
| `inset` | `boolean` | — | Отступ слева как у пункта с иконкой |
| `disabled` | `boolean` | `false` | Отключает пункт |

### DropdownMenuCheckboxItem

| Проп | Тип | Описание |
|------|-----|----------|
| `checked` | `boolean \| 'indeterminate'` | Состояние чекбокса |
| `onCheckedChange` | `(checked: boolean) => void` | Обработчик изменения |
| `inset` | `boolean` | Отступ слева |

### DropdownMenuRadioItem

| Проп | Тип | Описание |
|------|-----|----------|
| `value` | `string` | Значение пункта |
| `inset` | `boolean` | Отступ слева |

### Реэкспорты Radix

| Компонент | Описание |
|-----------|----------|
| `DropdownMenu` | Корневой компонент |
| `DropdownMenuTrigger` | Триггер, поддерживает `asChild` |
| `DropdownMenuGroup` | Группировка пунктов |
| `DropdownMenuRadioGroup` | Группа радио-пунктов |
| `DropdownMenuSub` / `SubTrigger` / `SubContent` | Подменю |
| `DropdownMenuSeparator` | Разделитель |
| `DropdownMenuShortcut` | Горячая клавиша (выравнивается вправо) |

## Examples

### Чекбоксы

```tsx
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
```

### Радио-группа + подменю

```tsx
<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button>Настройки</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuLabel>Сортировка</DropdownMenuLabel>
    <DropdownMenuRadioGroup value={sort} onValueChange={setSort}>
      <DropdownMenuRadioItem value="name">По имени</DropdownMenuRadioItem>
      <DropdownMenuRadioItem value="date">По дате</DropdownMenuRadioItem>
    </DropdownMenuRadioGroup>
    <DropdownMenuSeparator />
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
