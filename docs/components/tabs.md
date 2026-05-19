# Tabs

Компонент вкладок на базе Radix UI Tabs. Состоит из четырёх частей: `TabsRoot`, `TabsList`, `TabsTrigger`, `TabsContent`. Поддерживает три режима отображения (`mode`) и семантические цвета (`variant`). Параметры передаются через контекст — не нужно дублировать на каждом триггере.

---

## Использование

```tsx
import { TabsRoot, TabsList, TabsTrigger, TabsContent } from 'vibe-ui-kit'

// Базовый (solid)
<TabsRoot defaultValue="profile">
  <TabsList>
    <TabsTrigger value="profile">Профиль</TabsTrigger>
    <TabsTrigger value="settings">Настройки</TabsTrigger>
    <TabsTrigger value="billing">Оплата</TabsTrigger>
  </TabsList>
  <TabsContent value="profile">Содержимое профиля</TabsContent>
  <TabsContent value="settings">Содержимое настроек</TabsContent>
  <TabsContent value="billing">Содержимое оплаты</TabsContent>
</TabsRoot>

// Underline с цветом primary
<TabsRoot defaultValue="all" mode="underline" variant="primary">
  <TabsList>
    <TabsTrigger value="all">Все</TabsTrigger>
    <TabsTrigger value="active">Активные</TabsTrigger>
    <TabsTrigger value="archived">Архивные</TabsTrigger>
  </TabsList>
  <TabsContent value="all">...</TabsContent>
</TabsRoot>

// Pill, маленький размер
<TabsRoot defaultValue="day" mode="pill" size="sm">
  <TabsList>
    <TabsTrigger value="day">День</TabsTrigger>
    <TabsTrigger value="week">Неделя</TabsTrigger>
    <TabsTrigger value="month">Месяц</TabsTrigger>
  </TabsList>
  <TabsContent value="day">...</TabsContent>
</TabsRoot>

// Управляемые вкладки
<TabsRoot value={activeTab} onValueChange={setActiveTab} mode="underline">
  ...
</TabsRoot>

// Отключённая вкладка
<TabsTrigger value="billing" disabled>Оплата</TabsTrigger>
```

---

## Пропсы

### TabsRoot

| Проп            | Тип           | По умолчанию | Описание                                         |
| --------------- | ------------- | ------------ | ------------------------------------------------ |
| `variant`       | `TabsVariant` | `'default'`  | Цвет активного триггера, передаётся через контекст |
| `mode`          | `TabsMode`    | `'solid'`    | Режим отображения, передаётся через контекст     |
| `size`          | `TabsSize`    | `'md'`       | Размер триггеров, передаётся через контекст      |
| `value`         | `string`      | —            | Управляемое значение активной вкладки            |
| `defaultValue`  | `string`      | —            | Начальная активная вкладка (неуправляемый)       |
| `onValueChange` | `(v: string) => void` | — | Коллбэк при смене вкладки                    |
| `orientation`   | `'horizontal' \| 'vertical'` | `'horizontal'` | Ориентация                    |
| `className`     | `string`      | —            | CSS-классы                                       |

### TabsList

| Проп      | Тип        | По умолчанию     | Описание                                        |
| --------- | ---------- | ---------------- | ----------------------------------------------- |
| `mode`    | `TabsMode` | из контекста     | Переопределяет режим списка                     |
| `className` | `string` | —                | CSS-классы                                      |

### TabsTrigger

| Проп      | Тип           | По умолчанию     | Описание                                        |
| --------- | ------------- | ---------------- | ----------------------------------------------- |
| `value`   | `string`      | обязательный     | Идентификатор вкладки                           |
| `variant` | `TabsVariant` | из контекста     | Переопределяет цвет                             |
| `mode`    | `TabsMode`    | из контекста     | Переопределяет режим                            |
| `size`    | `TabsSize`    | из контекста     | Переопределяет размер                           |
| `disabled`| `boolean`     | —                | Отключает вкладку                               |
| `className`| `string`     | —                | CSS-классы                                      |

### TabsContent

| Проп      | Тип      | По умолчанию | Описание                          |
| --------- | -------- | ------------ | --------------------------------- |
| `value`   | `string` | обязательный | Идентификатор вкладки             |
| `className`| `string`| —            | CSS-классы                        |

---

## variant — цвет активной вкладки

Работает только в режимах `underline` и `pill`. В режиме `solid` активный триггер всегда белый.

| variant   | underline (active)                              | pill (active)                                      |
| --------- | ----------------------------------------------- | -------------------------------------------------- |
| `default` | `text-default-900 border-default-900`           | `bg-default-100 text-default-900 border-default-200` |
| `primary` | `text-primary-700 border-primary-600`           | `bg-primary-50 text-primary-700 border-primary-300`  |
| `success` | `text-success-700 border-success-600`           | `bg-success-50 text-success-700 border-success-300`  |
| `danger`  | `text-danger-700 border-danger-600`             | `bg-danger-50 text-danger-700 border-danger-300`     |

---

## mode — режим отображения

| mode        | Описание                                                      |
| ----------- | ------------------------------------------------------------- |
| `solid`     | Таб-бар с серым фоном, активный — белый с тенью              |
| `underline` | Линия под активной вкладкой, список растягивается на всю ширину |
| `pill`      | Округлые теги, активный — с фоном и рамкой                   |

---

## size

| size | Высота триггера | Размер текста |
| ---- | --------------- | ------------- |
| `xs` | h-8             | text-xs       |
| `sm` | h-9             | text-sm       |
| `md` | h-10            | text-md       |
| `lg` | h-11            | text-lg       |
| `xl` | h-12            | text-xl       |

---

## Экспорты

```ts
import { TabsRoot, TabsList, TabsTrigger, TabsContent } from 'vibe-ui-kit'
import type {
  TabsRootProps,
  TabsListProps,
  TabsTriggerProps,
  TabsContentProps,
  TabsVariant,
  TabsMode,
  TabsSize,
} from 'vibe-ui-kit'

// tv()-конфиги для расширения
import { tabsList, tabsTrigger, tabsContent } from 'vibe-ui-kit'
```

---

## Смотрите также

- [../props.md](../props.md) — variant, mode, size, disabled, icons
- [../colors.md](../colors.md) — цветовая палитра
- `src/components/ui/Tabs/Tabs.tsx` — реализация
