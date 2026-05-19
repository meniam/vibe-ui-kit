# vibe-ui-kit

React UI-компоненты на базе Radix UI, Tailwind CSS v4 и tailwind-variants.

60+ компонентов с единой системой вариантов, типографикой и цветовой палитрой.

## Установка

```bash
npm install vibe-ui-kit
```

**Peer-зависимости:**

```bash
npm install tailwindcss @radix-ui/react-dialog clsx tailwind-merge tailwind-variants
```

## Использование

```tsx
import { Button, Input, Dialog } from 'vibe-ui-kit'
import 'vibe-ui-kit/styles'

function App() {
  return (
    <Button variant="primary" mode="solid">
      Нажми меня
    </Button>
  )
}
```

## Архитектура

### Система вариантов

| Параметр | Описание | Значения |
|------------|----------|----------|
| **variant** | Цветовая палитра | `primary`, `danger`, `success`, `warning`, `info`, `default`, `secondary`, `muted`, `light`, `dark` |
| **mode** | Визуальный стиль | `solid`, `outline`, `ghost`, `link`, `close`, `utility` |
| **size** | Размер | `xs`, `sm`, `md`, `lg`, `xl` |

**Принцип:** `variant` × `mode` = цвет × стиль.

```tsx
<Button variant="danger" mode="outline">Удалить</Button>
<Button variant="success" mode="solid">Сохранить</Button>
```

### Иконки

```tsx
<Button startIcon={<Icon />}>С иконкой слева</Button>
<Button endIcon={<Icon />}>С иконкой справа</Button>
<Button mode="utility"><Icon /></Button> // Только иконка
```

Иконки оборачиваются в `<span data-icon="true">` и автоматически масштабируются через CSS.

### Полиморфные элементы

```tsx
<Button href="/dashboard">Рендерится как ссылка</Button>
<Button>Рендерится как кнопка</Button>
```

## Компоненты

### Базовые

| Компонент | Описание | Экспорты |
|-----------|----------|----------|
| **Button** | Полиморфная кнопка/ссылка | `Button`, `button`, `ButtonProps`, `ButtonVariant`, `ButtonMode`, `ButtonSize` |
| **Input** | Поле ввода с иконками, material-лейблом | `Input`, `input`, `inputWrapper`, `InputProps`, `InputVariant`, `InputSize`, `InputMode` |
| **InputGroup** | Группировка input с аддонами | `InputGroup`, `InputGroupAddon`, `InputGroupButton`, `InputGroupText`, `InputGroupInput` |
| **DropdownMenu** | Выпадающее меню | `DropdownMenu`, `DropdownMenuTrigger`, `DropdownMenuContent`, `DropdownMenuItem`, `DropdownMenuCheckboxItem`, `DropdownMenuRadioItem`, `DropdownMenuSeparator` |
| **Tooltip** | Подсказка при наведении | `Tooltip`, `TooltipTrigger`, `TooltipContent`, `TooltipProvider` |

### Формы

| Компонент | Описание |
|-----------|----------|
| **Checkbox** | Чекбокс с `indicator` |
| **RadioGroup** | Группа радио-кнопок (`RadioGroupRoot`, `RadioGroupItem`) |
| **Switch** | Тумблер on/off |
| **Select** | Выпадающий список с порталом (`SelectTrigger`, `SelectContent`, `SelectItem`) |
| **NativeSelect** | Нативный `<select>` |
| **Textarea** | Многострочное поле ввода |
| **Slider** | Слайдер диапазона |
| **Toggle** | Кнопка-переключатель |
| **ToggleGroup** | Группа toggle-кнопок |
| **InputOTP** | OTP-ввод по слотам (`InputOTP`, `InputOTPGroup`, `InputOTPSlot`) |
| **Field** | Обёртка для форм с label и helper-text |

### Навигация

| Компонент | Описание |
|-----------|----------|
| **Breadcrumb** | Хлебные крошки (`BreadcrumbRoot`, `BreadcrumbList`, `BreadcrumbItem`, `BreadcrumbLink`, `BreadcrumbSeparator`) |
| **Item** | Элемент списка/меню |
| **Menubar** | Верхнее меню-бар |
| **NavigationMenu** | Навигационное меню |
| **Pagination** | Пагинация (`PaginationRoot`, `PaginationContent`, `PaginationItem`, `PaginationLink`, `PaginationPrevious`, `PaginationNext`) |
| **Sidebar** | Боковая панель (`Sidebar`, `SidebarHeader`, `SidebarContent`, `SidebarFooter`, `SidebarMenu`, `SidebarMenuItem`, `SidebarMenuButton`) |
| **Tabs** | Вкладки (`TabsRoot`, `TabsList`, `TabsTrigger`, `TabsContent`) |

### Оверлеи

| Компонент | Описание |
|-----------|----------|
| **Dialog** | Модальное окно (`DialogRoot`, `DialogTrigger`, `DialogContent`, `DialogHeader`, `DialogFooter`, `DialogTitle`, `DialogDescription`) |
| **AlertDialog** | Алерт-диалог (`AlertDialogRoot`, `AlertDialogTrigger`, `AlertDialogContent`, `AlertDialogAction`, `AlertDialogCancel`) |
| **Sheet** | Боковая панель (`SheetRoot`, `SheetTrigger`, `SheetContent`, `SheetHeader`, `SheetFooter`) |
| **Drawer** | Мобильный drawer (`DrawerRoot`, `DrawerTrigger`, `DrawerContent`, `DrawerHeader`, `DrawerFooter`, `DrawerNestedRoot`) |
| **Popover** | Поповер (`PopoverRoot`, `PopoverTrigger`, `PopoverContent`, `PopoverAnchor`) |
| **HoverCard** | Карточка при ховере (`HoverCardRoot`, `HoverCardTrigger`, `HoverCardContent`) |
| **ContextMenu** | Контекстное меню (`ContextMenuRoot`, `ContextMenuTrigger`, `ContextMenuContent`, `ContextMenuItem`) |
| **Toast** | Уведомления (`ToastProvider`, `ToastViewport`, `Toast`, `ToastTitle`, `ToastDescription`, `ToastAction`, `ToastClose`) |
| **Sonner** | Уведомления Sonner (`Toaster`, `sonnerConfig`) |

### Контейнеры и обратная связь

| Компонент | Описание |
|-----------|----------|
| **Alert** | Алерт/уведомление (`AlertRoot`, `AlertTitle`, `AlertDescription`) |
| **Card** | Карточка (`Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`) |
| **Accordion** | Аккордеон (`AccordionRoot`, `AccordionItem`, `AccordionTrigger`, `AccordionContent`) |
| **Collapsible** | Сворачиваемый блок (`CollapsibleRoot`, `CollapsibleTrigger`, `CollapsibleContent`) |
| **Progress** | Прогресс-бар |
| **ScrollArea** | Область скролла (`ScrollArea`, `ScrollAreaRoot`, `ScrollAreaViewport`, `ScrollAreaScrollbar`, `ScrollAreaThumb`) |
| **Table** | Таблица (`Table`, `TableHeader`, `TableBody`, `TableFooter`, `TableRow`, `TableHead`, `TableCell`, `TableCaption`) |
| **Resizable** | Изменяемые панели (`ResizablePanelGroup`, `ResizablePanel`, `ResizableHandle`) |
| **Empty** | Пустое состояние (`Empty`, `emptyRoot`, `emptyIcon`, `emptyTitle`, `emptyDescription`) |

### Утилиты

| Компонент | Описание |
|-----------|----------|
| **Badge** | Бейдж/метка |
| **Avatar** | Аватар с fallback (`Avatar`, `AvatarRoot`, `AvatarImage`, `AvatarFallback`) |
| **Spinner** | Спиннер загрузки |
| **Skeleton** | Скелетон-заглушка |
| **Separator** | Разделитель |
| **Kbd** | Клавиша клавиатуры |
| **Label** | Метка формы |
| **Typography** | Типографика |
| **AspectRatio** | Соотношение сторон |
| **ButtonGroup** | Группа кнопок |
| **Direction** | Направление текста (RTL) |

### Сложные компоненты

| Компонент | Описание |
|-----------|----------|
| **Command** | Командная палитра (`CommandRoot`, `CommandInput`, `CommandList`, `CommandItem`, `CommandGroup`, `CommandSeparator`, `CommandDialog`) |
| **Combobox** | Комбинированный список |
| **Calendar** | Календарь (react-day-picker) |
| **DatePicker** | Выбор даты |
| **Carousel** | Карусель (embla-carousel) — `CarouselRoot`, `CarouselContent`, `CarouselItem`, `CarouselPrevious`, `CarouselNext` |
| **Chart** | Графики (recharts) — `ChartContainer`, `ChartTooltip`, `ChartLegend` |
| **DataTable** | Таблица с данными (tanstack-table) — `DataTable`, `createColumnHelper` |

## Пропсы

### variant — цвет

| Значение | Применение |
|----------|------------|
| `primary` | Главное действие (CTA) |
| `danger` | Удалить, отклонить |
| `success` | Сохранить, подтвердить |
| `warning` | Предупреждение |
| `info` | Информация |
| `default` | Нейтральное |
| `secondary` | Второстепенное |
| `muted` | Приглушённое |
| `light` | Светлый фон |
| `dark` | Тёмный акцент |

### mode — стиль

| Значение | Описание |
|----------|----------|
| `solid` | Залитый фон |
| `outline` | Рамка без фона |
| `ghost` | Без фона/рамки |
| `link` | Ссылка |
| `close` | Круглая кнопка-крестик |
| `utility` | Иконка-кнопка |

### size — размер

| size | Высота | Текст |
|------|--------|-------|
| `xs` | 32px | text-xs |
| `sm` | 36px | text-sm |
| `md` | 40px | text-md |
| `lg` | 44px | text-lg |
| `xl` | 48px | text-xl |

Высота совпадает у Button и Input для выравнивания в формах.

### loading

```tsx
<Button loading>Загрузка...</Button>
```

- Спиннер вместо startIcon
- Кнопка disabled
- cursor-wait

### disabled

```tsx
<Button disabled>Отключено</Button>
```

Применяет `opacity-50 cursor-not-allowed`. Для ссылок — `aria-disabled="true"`.

## Цветовая система

Каждый цвет имеет шкалу 50–950.

### Токены

| Токен | Применение |
|-------|------------|
| `default` | Фон, ховер, бордер, фокус |
| `primary` | Акцент, solid-фон, hover |
| `success` | Успех, light-вариант |
| `danger` | Ошибка, light-вариант |
| `warning` | Предупреждение |
| `info` | Информация |

### Примеры

**Solid кнопка:**
```
bg-primary-600 hover:bg-primary-700
```

**Outline кнопка:**
```
border-primary-600 text-primary-600 hover:bg-primary-600
```

**Focus ring:**
```
focus-visible:ring-primary-500
```

### Кастомизация токенов

```css
@theme {
  --color-primary-50: oklch(0.97 0.01 240);
  --color-primary-500: oklch(0.62 0.18 240);
}
```

## Storybook

```bash
npm run storybook
```

Документация и интерактивные примеры доступны на `http://localhost:6006`.

## Скрипты

```bash
npm run check      # type-check + lint + format:check
npm run build      # сборка библиотеки в dist/
npm run storybook  # dev сервер
npm run lint:fix   # ESLint auto-fix
npm run format     # Prettier write
```

## Лицензия

MIT © Eugene Myazin
