# Avatar

Аватар пользователя на базе Radix UI Avatar. Отображает фото или инициалы-заглушку с поддержкой вариантов цвета (`variant`) и размеров (`size`).

---

## Использование

```tsx
import { Avatar } from 'vibe-ui-kit'

// С фото (фолбэк — инициалы из строки)
<Avatar src="/avatars/john.jpg" fallback="John Doe" />

// Только инициалы
<Avatar fallback="Анна Смирнова" variant="primary" />

// Размеры
<Avatar fallback="AB" size="xs" />
<Avatar fallback="AB" size="sm" />
<Avatar fallback="AB" size="md" />
<Avatar fallback="AB" size="lg" />
<Avatar fallback="AB" size="xl" />

// Семантические цвета
<Avatar fallback="OK" variant="success" />
<Avatar fallback="!" variant="danger" />
<Avatar fallback="i" variant="info" />
```

```tsx
// Составные примитивы — полный контроль
import { AvatarRoot, AvatarImage, AvatarFallback } from 'vibe-ui-kit'

<AvatarRoot size="lg">
  <AvatarImage src="/photo.jpg" alt="Иван Петров" />
  <AvatarFallback variant="primary" size="lg">ИП</AvatarFallback>
</AvatarRoot>
```

---

## Пропсы

### Avatar (удобная обёртка)

| Проп        | Тип             | По умолчанию | Описание                                                  |
| ----------- | --------------- | ------------ | --------------------------------------------------------- |
| `src`       | `string`        | —            | URL изображения                                           |
| `alt`       | `string`        | —            | Alt-текст изображения                                     |
| `fallback`  | `string`        | —            | Строка для генерации инициалов (берутся первые 2 слова)   |
| `size`      | `AvatarSize`    | `'md'`       | Размер: xs, sm, md, lg, xl                                |
| `variant`   | `AvatarVariant` | `'default'`  | Цвет заглушки                                             |
| `className` | `string`        | —            | Дополнительные CSS-классы для корневого элемента          |

### AvatarRoot

| Проп        | Тип          | По умолчанию | Описание                  |
| ----------- | ------------ | ------------ | ------------------------- |
| `size`      | `AvatarSize` | `'md'`       | Размер контейнера         |
| `className` | `string`     | —            | Дополнительные CSS-классы |

### AvatarFallback

| Проп        | Тип             | По умолчанию | Описание                  |
| ----------- | --------------- | ------------ | ------------------------- |
| `variant`   | `AvatarVariant` | `'default'`  | Цвет заглушки             |
| `size`      | `AvatarSize`    | `'md'`       | Размер текста заглушки    |
| `className` | `string`        | —            | Дополнительные CSS-классы |

---

## variant — цвет заглушки

| variant     | Фон / текст                              |
| ----------- | ---------------------------------------- |
| `default`   | bg-default-200 / text-default-700        |
| `primary`   | bg-primary-100 / text-primary-700        |
| `secondary` | bg-default-300 / text-default-800        |
| `success`   | bg-success-100 / text-success-700        |
| `warning`   | bg-warning-100 / text-warning-700        |
| `danger`    | bg-danger-100 / text-danger-700          |
| `info`      | bg-info-100 / text-info-700              |
| `light`     | bg-default-50 / text-default-500         |
| `dark`      | bg-default-800 / text-white              |
| `muted`     | bg-default-100 / text-default-400        |

---

## size

| size | Диаметр | Текст    |
| ---- | ------- | -------- |
| xs   | 24px    | text-xs  |
| sm   | 32px    | text-sm  |
| md   | 40px    | text-md  |
| lg   | 48px    | text-lg  |
| xl   | 64px    | text-xl  |

---

## Экспорты

```ts
import { Avatar, AvatarRoot, AvatarImage, AvatarFallback } from 'vibe-ui-kit'
import type { AvatarProps, AvatarRootProps, AvatarImageProps, AvatarFallbackProps } from 'vibe-ui-kit'
import type { AvatarVariant, AvatarSize } from 'vibe-ui-kit'

// tv()-конфиги для расширения
import { avatarRoot, avatarImage, avatarFallback } from 'vibe-ui-kit'
```

---

## Смотрите также

- [../props.md](../props.md) — variant, mode, size, disabled, icons
- [../colors.md](../colors.md) — цветовая палитра
- `src/components/ui/Avatar/Avatar.tsx` — реализация
