# Empty

Компонент пустого состояния: иконка, заголовок, описание и опциональное действие. Используется когда список или контент пуст.

---

## Использование

```tsx
import { Empty } from 'vibe-ui-kit'

// Минимальное
<Empty title="Ничего не найдено" />

// Полное
<Empty
  icon={<InboxIcon />}
  title="Нет задач"
  description="Создайте первую задачу, чтобы начать работу."
  action={<Button>Создать задачу</Button>}
/>

// Размеры
<Empty size="sm" title="Нет результатов" description="Попробуйте изменить фильтры." />
<Empty size="xl" icon={<FolderIcon />} title="Папка пуста" />

// Встроенный в таблицу
<Empty
  size="xs"
  title="Нет данных"
  description="Добавьте записи для отображения."
/>
```

---

## Пропсы

| Проп          | Тип           | По умолчанию | Описание                                         |
| ------------- | ------------- | ------------ | ------------------------------------------------ |
| `size`        | `EmptySize`   | `'md'`       | Размер: отступы, иконка, текст                   |
| `icon`        | `ReactNode`   | —            | Иконка (SVG). Цвет `text-default-300`            |
| `title`       | `ReactNode`   | —            | Заголовок. Рендерится как `<p>`, не `<h*>`       |
| `description` | `ReactNode`   | —            | Описание. Ограничено `max-w-sm`                  |
| `action`      | `ReactNode`   | —            | Действие (кнопка, ссылка). Отступ `mt-1` сверху |
| `children`    | `ReactNode`   | —            | Произвольный контент после всех секций           |
| `className`   | `string`      | —            | Дополнительные CSS-классы                        |

Принимает все стандартные `HTMLDivElement` атрибуты.

---

## size

| size | Отступы       | Размер иконки | Размер текста |
| ---- | ------------- | ------------- | ------------- |
| xs   | py-4 px-3     | 24×24 px      | text-xs       |
| sm   | py-6 px-4     | 32×32 px      | text-sm       |
| md   | py-10 px-6    | 48×48 px      | text-md       |
| lg   | py-16 px-8    | 64×64 px      | text-lg       |
| xl   | py-20 px-10   | 80×80 px      | text-xl       |

Размер применяется ко всем внутренним элементам: иконке, заголовку и описанию.

---

## Экспорты

```ts
import { Empty } from 'vibe-ui-kit'
import type { EmptyProps, EmptySize } from 'vibe-ui-kit'

// tv()-конфиги для расширения
import { emptyRoot, emptyIcon, emptyTitle, emptyDescription } from 'vibe-ui-kit'
```

---

## Смотрите также

- [../props.md](../props.md) — variant, mode, size, disabled, icons
- `src/components/ui/Empty/Empty.tsx` — реализация
