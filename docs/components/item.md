# Item

Строка списка с поддержкой иконок, описания, состояний `selected`/`disabled` и вариантов цвета. Используется как строительный блок для меню, дропдаунов, списков выбора и навигационных элементов.

---

## Использование

```tsx
import { Item } from 'vibe-ui-kit'

// Базовое
<Item label="Профиль" />

// С описанием
<Item label="Администратор" description="Полный доступ" />

// С иконками
<Item startIcon={<UserIcon />} label="Пользователи" />
<Item label="Экспорт" endIcon={<ArrowRightIcon />} />
<Item startIcon={<FileIcon />} label="Документ" endIcon={<ChevronRightIcon />} />

// Выбранный элемент
<Item label="Настройки" selected />
<Item label="Удалить" variant="danger" selected />

// Отключённый
<Item label="Архив" disabled />

// Варианты цвета
<Item label="Сохранить" variant="success" />
<Item label="Удалить" variant="danger" />
<Item label="Предупреждение" variant="warning" />

// Размер
<Item label="Компактный" size="sm" />
<Item label="Увеличенный" size="lg" />

// Произвольное содержимое (через children)
<Item startIcon={<UserIcon />}>
  <span className="font-medium">Имя</span>
  <span className="text-xs text-default-400">Подзаголовок</span>
</Item>
```

---

## Пропсы

| Проп          | Тип           | По умолчанию | Описание                                          |
| ------------- | ------------- | ------------ | ------------------------------------------------- |
| `variant`     | `ItemVariant` | `'default'`  | Цвет hover и selected-состояния                  |
| `size`        | `ItemSize`    | `'md'`       | Размер: xs, sm, md, lg, xl                        |
| `selected`    | `boolean`     | `false`      | Выбранное состояние (`aria-selected`, bold)       |
| `disabled`    | `boolean`     | `false`      | Отключённое состояние (`aria-disabled`)           |
| `startIcon`   | `ReactNode`   | —            | Иконка слева                                      |
| `endIcon`     | `ReactNode`   | —            | Иконка справа (прижата к правому краю)            |
| `label`       | `ReactNode`   | —            | Основной текст (с `truncate`)                     |
| `description` | `ReactNode`   | —            | Подпись под `label` (`text-xs text-default-400`)  |
| `className`   | `string`      | —            | Дополнительные CSS-классы                         |
| `children`    | `ReactNode`   | —            | Произвольное содержимое вместо/дополнительно к label/description |

---

## variant — цвет

| variant     | hover-фон           | selected-фон         |
| ----------- | ------------------- | -------------------- |
| `default`   | default-100         | default-100          |
| `primary`   | primary-50          | primary-50           |
| `secondary` | default-100         | default-100          |
| `success`   | success-50          | success-50           |
| `warning`   | warning-50          | warning-50           |
| `danger`    | danger-50           | danger-50            |
| `info`      | info-50             | info-50              |
| `light`     | default-50          | default-50           |
| `dark`      | default-200         | default-200          |
| `muted`     | default-100         | default-100          |

В `selected` состоянии текст становится `font-medium`.

---

## size

| size | Высота  | Текст    | Padding          |
| ---- | ------- | -------- | ---------------- |
| `xs` | min-h-6 | text-xs  | py-0.5 px-1      |
| `sm` | min-h-7 | text-sm  | py-1 px-1.5      |
| `md` | min-h-8 | text-md  | py-1.5 px-2      |
| `lg` | min-h-9 | text-lg  | py-2 px-2.5      |
| `xl` | min-h-10 | text-xl | py-2.5 px-3      |

---

## Иконки

Иконки оборачиваются в `<span data-icon="true">`. CSS `[&_[data-icon]]:w-4 [&_[data-icon]]:h-4` задаёт размер автоматически. `endIcon` прижимается к правому краю через `ml-auto`.

---

## Экспорты

```ts
import { Item } from 'vibe-ui-kit'
import type { ItemProps, ItemVariant, ItemSize } from 'vibe-ui-kit'

// tv()-конфиг
import { item } from 'vibe-ui-kit'
```

---

## Смотрите также

- [../props.md](../props.md) — variant, size, disabled, icons
- [../colors.md](../colors.md) — цветовая палитра
