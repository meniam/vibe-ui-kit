# Sidebar

Боковая навигационная панель. Состоит из составных компонентов: шапка, контент, футер, группы и меню. Вариант (`variant`) задаётся на корневом `<Sidebar>` и автоматически передаётся вложенным элементам через контекст.

---

## Использование

```tsx
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from 'vibe-ui-kit'

// Светлый сайдбар (по умолчанию)
<Sidebar>
  <SidebarHeader>
    <Logo />
  </SidebarHeader>
  <SidebarContent>
    <SidebarGroup>
      <SidebarGroupLabel>Навигация</SidebarGroupLabel>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton isActive onClick={() => navigate('/dashboard')}>
            <HomeIcon data-icon="true" />
            Дашборд
          </SidebarMenuButton>
        </SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarMenuButton onClick={() => navigate('/settings')}>
            <SettingsIcon data-icon="true" />
            Настройки
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarGroup>
  </SidebarContent>
  <SidebarFooter>
    <UserProfile />
  </SidebarFooter>
</Sidebar>

// Тёмный вариант, широкий
<Sidebar variant="dark" width="lg">
  <SidebarHeader>...</SidebarHeader>
  <SidebarContent>...</SidebarContent>
</Sidebar>
```

---

## Пропсы

### Sidebar

| Проп        | Тип              | По умолчанию | Описание                              |
| ----------- | ---------------- | ------------ | ------------------------------------- |
| `variant`   | `SidebarVariant` | `'default'`  | Цветовая тема: default, dark          |
| `width`     | `SidebarWidth`   | `'md'`       | Ширина панели: sm, md, lg, xl         |
| `className` | `string`         | —            | Дополнительные CSS-классы             |
| `children`  | `ReactNode`      | —            | Содержимое                            |

### SidebarMenuButton

| Проп        | Тип       | По умолчанию | Описание                              |
| ----------- | --------- | ------------ | ------------------------------------- |
| `isActive`  | `boolean` | `false`      | Активный (выбранный) пункт меню       |
| `className` | `string`  | —            | Дополнительные CSS-классы             |

Принимает все стандартные `ButtonHTMLAttributes`.

Остальные компоненты (`SidebarHeader`, `SidebarContent`, `SidebarFooter`, `SidebarGroup`, `SidebarGroupLabel`, `SidebarMenu`, `SidebarMenuItem`) принимают стандартные HTML-атрибуты и `className`.

---

## variant — тема

| variant   | Описание                                        |
| --------- | ----------------------------------------------- |
| `default` | Белый фон, серая рамка, тёмный текст            |
| `dark`    | Тёмный фон (`default-900`), белый текст         |

---

## width — ширина

| width | CSS-класс |
| ----- | --------- |
| `sm`  | w-48      |
| `md`  | w-56      |
| `lg`  | w-64      |
| `xl`  | w-72      |

---

## Иконки в SidebarMenuButton

Иконки должны иметь `data-icon="true"` на обёрточном `<span>`. CSS `[&_[data-icon]]:w-4 [&_[data-icon]]:h-4` задаёт размеры автоматически.

```tsx
<SidebarMenuButton>
  <span data-icon="true"><HomeIcon /></span>
  Главная
</SidebarMenuButton>
```

---

## Экспорты

```ts
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from 'vibe-ui-kit'

import type {
  SidebarProps,
  SidebarHeaderProps,
  SidebarContentProps,
  SidebarFooterProps,
  SidebarGroupProps,
  SidebarGroupLabelProps,
  SidebarMenuProps,
  SidebarMenuItemProps,
  SidebarMenuButtonProps,
  SidebarVariant,
  SidebarWidth,
} from 'vibe-ui-kit'
```

`tv()`-конфиги: `sidebarRoot`, `sidebarHeader`, `sidebarContent`, `sidebarFooter`, `sidebarGroup`, `sidebarGroupLabel`, `sidebarMenu`, `sidebarMenuItem`, `sidebarMenuButton`.

---

## Смотрите также

- [../props.md](../props.md) — variant, icons
- [../colors.md](../colors.md) — цветовая палитра
- `src/components/ui/Sidebar/Sidebar.tsx` — реализация
