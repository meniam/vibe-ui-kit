# HoverCard

Карточка-подсказка, появляющаяся при наведении на триггер. Основана на [@radix-ui/react-hover-card](https://www.radix-ui.com/docs/primitives/components/hover-card).

---

## Использование

```tsx
import { HoverCardRoot, HoverCardTrigger, HoverCardContent } from 'vibe-ui-kit'

<HoverCardRoot>
  <HoverCardTrigger asChild>
    <a href="/user/john">@john</a>
  </HoverCardTrigger>
  <HoverCardContent>
    <div className="flex gap-3">
      <img src="/avatar.png" className="w-10 h-10 rounded-full" />
      <div>
        <p className="font-semibold">John Doe</p>
        <p className="text-sm text-default-500">Joined January 2022</p>
      </div>
    </div>
  </HoverCardContent>
</HoverCardRoot>

// Позиционирование
<HoverCardContent side="top" align="start" sideOffset={8}>
  ...
</HoverCardContent>
```

---

## Компоненты

| Компонент          | Описание                                                    |
| ------------------ | ----------------------------------------------------------- |
| `HoverCardRoot`    | Корневой контейнер (Radix `HoverCard.Root`)                 |
| `HoverCardTrigger` | Элемент-триггер (Radix `HoverCard.Trigger`)                 |
| `HoverCardContent` | Содержимое карточки — рендерится через портал с анимацией   |

---

## Пропсы HoverCardContent

| Проп         | Тип                                   | По умолчанию | Описание                                       |
| ------------ | ------------------------------------- | ------------ | ---------------------------------------------- |
| `align`      | `'start' \| 'center' \| 'end'`       | `'center'`   | Выравнивание относительно триггера             |
| `sideOffset` | `number`                              | `4`          | Отступ от триггера в пикселях                  |
| `side`       | `'top' \| 'right' \| 'bottom' \| 'left'` | `'bottom'` | Сторона появления                            |
| `className`  | `string`                              | —            | Дополнительные CSS-классы                      |
| `children`   | `ReactNode`                           | —            | Содержимое карточки                            |

Остальные пропсы — от Radix `HoverCard.Content` (`openDelay`, `closeDelay`, `onOpenChange` и др. передаются через `HoverCardRoot`).

---

## Анимация

Карточка анимируется через data-атрибуты Radix: `fade-in/out`, `zoom-in/out-95`, `slide-in-from-*` в зависимости от стороны появления.

---

## Экспорты

```ts
import { HoverCardRoot, HoverCardTrigger, HoverCardContent } from 'vibe-ui-kit'
import type { HoverCardContentProps } from 'vibe-ui-kit'
```

`hoverCardContent` — экспортированный `tv()`-конфиг:

```ts
import { hoverCardContent } from 'vibe-ui-kit'
```

---

## Смотрите также

- [popover.md](popover.md) — карточка с кликом (интерактивная)
- [../props.md](../props.md) — общие соглашения пропсов
- `src/components/ui/HoverCard/HoverCard.tsx` — реализация
