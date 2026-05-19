# vibe-ui-kit

React UI компоненты на Radix UI + Tailwind CSS.

## Установка

```bash
npm install vibe-ui-kit
```

## Использование

```tsx
import { Button, Input, Dialog } from 'vibe-ui-kit'

function App() {
  return (
    <Dialog>
      <Button>Open</Button>
      <Input placeholder="Name" />
    </Dialog>
  )
}
```

## Структура документации

| Документ | Содержание |
|----------|------------|
| [`props.md`](props.md) | Система пропсов: variant, mode, size |
| [`colors.md`](colors.md) | Цветовая палитра и токены |
| [`authoring.md`](authoring.md) | Создание новых компонентов |
| [`components/*.md`](components/) | Документация компонентов |

## Категории компонентов

### Core
- [Button](components/button.md) — кнопка/ссылка с variant×mode
- [Input](components/input.md) — поле ввода с иконками
- [Badge](components/badge.md) — метка статуса
- [Card](components/card.md) — контейнер контента

### Forms
- [Select](components/select.md) — выпадающий список
- [Checkbox](components/checkbox.md) — чекбокс
- [Textarea](components/textarea.md) — многострочный ввод
- [Switch](components/switch.md) — переключатель
- [RadioGroup](components/radio-group.md) — радио-кнопки

### Overlays
- [Dialog](components/dialog.md) — модальное окно
- [AlertDialog](components/alert-dialog.md) — диалог подтверждения
- [Sheet](components/sheet.md) — боковая панель
- [Drawer](components/drawer.md) — выдвижной ящик
- [Popover](components/popover.md) — всплывающий блок
- [Tooltip](components/tooltip.md) — подсказка

### Data Display
- [Table](components/table.md) — таблица
- [DataTable](components/data-table.md) — таблица с сортировкой
- [Accordion](components/accordion.md) — аккордеон
- [Tabs](components/tabs.md) — вкладки

### Navigation
- [Breadcrumb](components/breadcrumb.md) — хлебные крошки
- [Pagination](components/pagination.md) — пагинация
- [Sidebar](components/sidebar.md) — боковое меню
- [NavigationMenu](components/navigation-menu.md) — навигационное меню

### Feedback
- [Alert](components/alert.md) — уведомление
- [Toast](components/toast.md) / [Sonner](components/sonner.md) — тосты
- [Progress](components/progress.md) — прогресс-бар
- [Skeleton](components/skeleton.md) — скелетон загрузки
- [Empty](components/empty.md) — пустое состояние

## Конвенции компонентов

### Составные компоненты (Compound)
```tsx
<SelectRoot>
  <SelectTrigger />
  <SelectContent>
    <SelectItem />
  </SelectContent>
</SelectRoot>
```

### Пропсы
| Проп | Описание | Типичные значения |
|------|----------|-------------------|
| `variant` | Цветовая палитра | `primary`, `danger`, `success`... |
| `mode` | Визуальный стиль | `solid`, `outline`, `ghost`... |
| `size` | Размер | `xs`, `sm`, `md`, `lg`, `xl` |

### Иконки
Иконки передаются через `startIcon` / `endIcon` и должны рендерить `data-icon="true"`:
```tsx
<span data-icon="true"><MyIcon /></span>
```

## Разработка

```bash
npm run storybook  # http://localhost:6006
npm run check      # lint + types + format
npm run build      # сборка в dist/
```
