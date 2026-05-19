# Tabs

Вкладки для переключения между секциями контента.

## Импорт

```tsx
import { TabsRoot, TabsList, TabsTrigger, TabsContent } from 'vibe-ui-kit'
```

## Базовое

```tsx
<TabsRoot defaultValue="account">
  <TabsList>
    <TabsTrigger value="account">Аккаунт</TabsTrigger>
    <TabsTrigger value="password">Пароль</TabsTrigger>
    <TabsTrigger value="settings">Настройки</TabsTrigger>
  </TabsList>
  <TabsContent value="account">
    <p>Настройки аккаунта</p>
  </TabsContent>
  <TabsContent value="password">
    <p>Смена пароля</p>
  </TabsContent>
</TabsRoot>
```

## Пропсы

### TabsRoot

| Prop | Тип | Описание |
|------|-----|----------|
| defaultValue | `string` | Активная вкладка по умолчанию |
| value | `string` | Управляемое значение |
| onValueChange | `(value: string) => void` | Колбэк при смене |

### TabsTrigger

| Prop | Тип | Описание |
|------|-----|----------|
| value | `string` | Значение вкладки (обязательно) |

### TabsContent

| Prop | Тип | Описание |
|------|-----|----------|
| value | `string` | Значение для отображения |

## Варианты

| variant | Описание |
|---------|----------|
| `default` | Залитый фон активной вкладки |
| `outline` | Рамка вокруг списка |

## Размеры

| size | Высота триггера |
|------|-----------------|
| xs | h-7 |
| sm | h-8 |
| md | h-9 |
| lg | h-10 |
| xl | h-11 |

```tsx
<TabsRoot>
  <TabsList size="sm">
    <TabsTrigger value="one">One</TabsTrigger>
  </TabsList>
</TabsRoot>
```
