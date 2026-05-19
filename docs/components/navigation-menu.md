# NavigationMenu

Горизонтальное навигационное меню с выпадающими панелями. Построено на `@radix-ui/react-navigation-menu`: поддерживает анимации, клавиатурную навигацию и viewport-контейнер для произвольного контента.

---

## Использование

```tsx
import {
  NavigationMenuRoot,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
} from 'vibe-ui-kit'

// Простая навигация (только ссылки)
<NavigationMenuRoot>
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuLink href="/docs">Документация</NavigationMenuLink>
    </NavigationMenuItem>
    <NavigationMenuItem>
      <NavigationMenuLink href="/blog">Блог</NavigationMenuLink>
    </NavigationMenuItem>
  </NavigationMenuList>
</NavigationMenuRoot>

// С выпадающей панелью
<NavigationMenuRoot>
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuTrigger>Компоненты</NavigationMenuTrigger>
      <NavigationMenuContent>
        <ul className="grid grid-cols-2 gap-2 p-4 w-[400px]">
          <li>
            <NavigationMenuLink href="/components/button">
              <div className="font-medium">Button</div>
              <p className="text-sm text-default-500">Кнопки действий</p>
            </NavigationMenuLink>
          </li>
          <li>
            <NavigationMenuLink href="/components/input">
              <div className="font-medium">Input</div>
              <p className="text-sm text-default-500">Текстовые поля</p>
            </NavigationMenuLink>
          </li>
        </ul>
      </NavigationMenuContent>
    </NavigationMenuItem>
  </NavigationMenuList>
</NavigationMenuRoot>
```

> `NavigationMenuViewport` и `NavigationMenuIndicator` встроены в `NavigationMenuRoot` — добавлять вручную не нужно.

---

## Компоненты

| Компонент                  | Описание                                                                   |
| -------------------------- | -------------------------------------------------------------------------- |
| `NavigationMenuRoot`       | Корневой контейнер; автоматически рендерит `NavigationMenuViewport`        |
| `NavigationMenuList`       | Горизонтальный список пунктов (`<ul>`)                                     |
| `NavigationMenuItem`       | Один пункт меню (Radix primitive, ре-экспорт)                             |
| `NavigationMenuTrigger`    | Кнопка пункта — раскрывает контент; добавляет шеврон с анимацией поворота  |
| `NavigationMenuContent`    | Содержимое выпадающей панели (произвольный JSX)                            |
| `NavigationMenuLink`       | Ссылка внутри контента или как самостоятельный пункт                       |
| `NavigationMenuViewport`   | Анимированный контейнер для Content-панелей (рендерится в `Root`)          |
| `NavigationMenuIndicator`  | Ромбовидный указатель, указывающий на активный триггер                     |

---

## Пропсы

Каждый компонент принимает `className` и все стандартные пропсы своего Radix-примитива.

| Компонент               | Ключевые пропсы Radix                                  |
| ----------------------- | ------------------------------------------------------ |
| `NavigationMenuRoot`    | `value`, `defaultValue`, `onValueChange`, `dir`, `delayDuration` |
| `NavigationMenuTrigger` | `disabled`, `asChild`                                  |
| `NavigationMenuContent` | `onInteractOutside`, `onPointerEnter`, `onPointerLeave` |
| `NavigationMenuLink`    | `href`, `active`, `asChild`, `onSelect`                |

---

## Анимации

Выпадающий Viewport анимируется через Tailwind data-атрибуты:

- `data-[state=open]`: `zoom-in-90` / `fade-in`
- `data-[state=closed]`: `zoom-out-95` / `fade-out`

Content внутри viewport анимируется при смене активного пункта:

- `data-[motion=from-start]`: `slide-in-from-left-52`
- `data-[motion=from-end]`: `slide-in-from-right-52`

---

## Экспорты

```ts
import {
  NavigationMenuRoot, NavigationMenuList, NavigationMenuItem,
  NavigationMenuTrigger, NavigationMenuContent, NavigationMenuLink,
  NavigationMenuViewport, NavigationMenuIndicator,
} from 'vibe-ui-kit'

import type {
  NavigationMenuRootProps, NavigationMenuListProps,
  NavigationMenuTriggerProps, NavigationMenuContentProps,
  NavigationMenuLinkProps, NavigationMenuViewportProps,
  NavigationMenuIndicatorProps,
} from 'vibe-ui-kit'

// tv()-конфиги для расширения
import {
  navigationMenuRoot, navigationMenuList, navigationMenuTrigger,
  navigationMenuContent, navigationMenuLink, navigationMenuViewport,
  navigationMenuIndicator,
} from 'vibe-ui-kit'
```

---

## Смотрите также

- [../props.md](../props.md) — variant, mode, size, disabled, icons
- `src/components/ui/NavigationMenu/NavigationMenu.tsx` — реализация
- [@radix-ui/react-navigation-menu](https://www.radix-ui.com/primitives/docs/components/navigation-menu) — документация примитива
