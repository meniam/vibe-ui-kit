# Toast

Уведомление поверх контента. Построено на Radix UI Toast.

## Import

```tsx
import {
  ToastProvider,
  ToastViewport,
  Toast,
  ToastTitle,
  ToastDescription,
  ToastAction,
  ToastClose,
} from 'vibe-ui-kit'
```

## Usage

Обёртка провайдера — один раз в корне приложения:

```tsx
<ToastProvider>
  <App />
  <ToastViewport />
</ToastProvider>
```

Базовый тост:

```tsx
<Toast open={open} onOpenChange={setOpen}>
  <ToastTitle>Сохранено</ToastTitle>
  <ToastDescription>Изменения применены.</ToastDescription>
  <ToastClose />
</Toast>
```

## Props

### Toast

| Проп | Тип | По умолчанию | Описание |
|------|-----|--------------|----------|
| `variant` | `'default' \| 'success' \| 'warning' \| 'danger' \| 'info'` | `'default'` | Цветовая схема |
| `open` | `boolean` | — | Управляемое состояние |
| `onOpenChange` | `(open: boolean) => void` | — | Колбэк изменения |
| `duration` | `number` | `5000` | Время показа (мс) |

### ToastAction

| Проп | Тип | Описание |
|------|-----|----------|
| `altText` | `string` | Обязателен для accessibility |

Остальные подкомпоненты принимают стандартные HTML-атрибуты + `className`.

## Examples

### С действием и вариантом

```tsx
<Toast variant="danger" open={open} onOpenChange={setOpen}>
  <ToastTitle>Ошибка</ToastTitle>
  <ToastDescription>Не удалось сохранить.</ToastDescription>
  <ToastAction altText="Повторить" onClick={retry}>Повторить</ToastAction>
  <ToastClose />
</Toast>
```

### Программное управление (hook)

```tsx
import { useToast } from 'vibe-ui-kit'

function MyComponent() {
  const { toast } = useToast()

  return (
    <Button
      onClick={() => toast({
        title: 'Готово',
        description: 'Файл загружен',
        variant: 'success'
      })}
    >
      Загрузить
    </Button>
  )
}
```
