# Sonner (Toaster)

Компонент для отображения всплывающих уведомлений (toast). Обёртка над библиотекой [sonner](https://sonner.emilkowal.ski/) с предустановленными дефолтами проекта: `gap: 12`, `richColors: true`.

---

## Использование

Разместите `<Toaster />` один раз в корне приложения, затем вызывайте `toast` из `sonner` из любого места.

```tsx
import { Toaster } from 'vibe-ui-kit'
import { toast } from 'sonner'

// В корне приложения
function App() {
  return (
    <>
      <Toaster />
      {/* ... */}
    </>
  )
}

// В любом компоненте
toast('Изменения сохранены')
toast.success('Запись создана')
toast.error('Ошибка при удалении')
toast.warning('Недостаточно прав')
toast.info('Обновление доступно')

// С описанием
toast.success('Пользователь добавлен', {
  description: 'Приглашение отправлено на почту',
})

// С действием
toast('Запись удалена', {
  action: {
    label: 'Отменить',
    onClick: () => restoreRecord(),
  },
})

// Переопределение позиции
<Toaster position="top-center" />
```

---

## Пропсы

`Toaster` принимает все пропсы оригинального `<Toaster>` из `sonner`. Ключевые:

| Проп         | Тип                                                                 | По умолчанию      | Описание                             |
| ------------ | ------------------------------------------------------------------- | ----------------- | ------------------------------------ |
| `position`   | `'top-left' \| 'top-center' \| 'top-right' \| 'bottom-left' \| 'bottom-center' \| 'bottom-right'` | `'bottom-right'` | Позиция контейнера уведомлений |
| `duration`   | `number`                                                            | `4000`            | Время показа (мс)                    |
| `richColors` | `boolean`                                                           | `true`            | Семантические цвета для типов toast  |
| `gap`        | `number`                                                            | `12`              | Отступ между уведомлениями (px)      |
| `expand`     | `boolean`                                                           | `false`           | Разворачивать стек при hover         |
| `closeButton`| `boolean`                                                           | `false`           | Кнопка закрытия на каждом toast      |
| `theme`      | `'light' \| 'dark' \| 'system'`                                     | `'light'`         | Цветовая схема                       |
| `className`  | `string`                                                            | —                 | CSS-класс контейнера                 |

Полный список пропсов — в документации [sonner](https://sonner.emilkowal.ski/).

---

## Экспорты

```ts
import { Toaster } from 'vibe-ui-kit'
import type { ToasterProps } from 'vibe-ui-kit'

// Конфиг дефолтов (gap, richColors)
import { sonnerConfig } from 'vibe-ui-kit'
```

Для вызова уведомлений импортируйте `toast` напрямую из `sonner`:

```ts
import { toast } from 'sonner'
```

---

## Смотрите также

- [../props.md](../props.md) — variant, mode, size, disabled, icons
- [../colors.md](../colors.md) — цветовая палитра
- `src/components/ui/Sonner/Sonner.tsx` — реализация
