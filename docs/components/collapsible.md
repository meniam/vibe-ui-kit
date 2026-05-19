# Collapsible

Раскрывающийся блок на базе Radix UI Collapsible с анимацией открытия/закрытия.

---

## Использование

```tsx
import { CollapsibleRoot, CollapsibleTrigger, CollapsibleContent } from 'vibe-ui-kit'

// Неуправляемый
<CollapsibleRoot>
  <CollapsibleTrigger>
    <Button mode="ghost">Показать детали</Button>
  </CollapsibleTrigger>
  <CollapsibleContent>
    <p>Скрытое содержимое</p>
  </CollapsibleContent>
</CollapsibleRoot>

// Управляемый
<CollapsibleRoot open={isOpen} onOpenChange={setIsOpen}>
  <CollapsibleTrigger asChild>
    <Button mode="outline">{isOpen ? 'Скрыть' : 'Показать'}</Button>
  </CollapsibleTrigger>
  <CollapsibleContent>
    <Card>
      <CardContent>Дополнительная информация</CardContent>
    </Card>
  </CollapsibleContent>
</CollapsibleRoot>

// Изначально открытый
<CollapsibleRoot defaultOpen>
  <CollapsibleTrigger>Фильтры</CollapsibleTrigger>
  <CollapsibleContent>
    ...
  </CollapsibleContent>
</CollapsibleRoot>
```

---

## Пропсы

### CollapsibleRoot

| Проп           | Тип                           | По умолчанию | Описание                          |
| -------------- | ----------------------------- | ------------ | --------------------------------- |
| `open`         | `boolean`                     | —            | Управляемое состояние             |
| `defaultOpen`  | `boolean`                     | `false`      | Начальное состояние               |
| `onOpenChange` | `(open: boolean) => void`     | —            | Обработчик смены состояния        |
| `disabled`     | `boolean`                     | `false`      | Запрещает открытие/закрытие       |

Реэкспорт `@radix-ui/react-collapsible` Root — принимает все Radix-пропсы.

### CollapsibleTrigger

Реэкспорт `@radix-ui/react-collapsible` Trigger. Поддерживает `asChild` для использования с произвольным элементом.

### CollapsibleContent

| Проп        | Тип        | По умолчанию | Описание                  |
| ----------- | ---------- | ------------ | ------------------------- |
| `className` | `string`   | —            | Дополнительные CSS-классы |
| `children`  | `ReactNode`| —            | Содержимое                |

Принимает все пропсы Radix CollapsibleContent.

---

## Анимация

`CollapsibleContent` использует CSS-анимации `animate-accordion-down` (открытие) и `animate-accordion-up` (закрытие). Анимации должны быть определены в CSS проекта-потребителя через `@keyframes`.

| Состояние | Класс                            |
| --------- | -------------------------------- |
| открыто   | `data-[state=open]:animate-accordion-down`  |
| закрыто   | `data-[state=closed]:animate-accordion-up`  |

---

## Экспорты

```ts
import { CollapsibleRoot, CollapsibleTrigger, CollapsibleContent } from 'vibe-ui-kit'
import type { CollapsibleContentProps } from 'vibe-ui-kit'

// tv()-конфиг для расширения
import { collapsibleContent } from 'vibe-ui-kit'
```

---

## Смотрите также

- [../props.md](../props.md) — variant, mode, size, disabled, icons
- `src/components/ui/Collapsible/Collapsible.tsx` — реализация
