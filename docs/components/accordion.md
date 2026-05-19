# Accordion

Раскрывающиеся секции на базе Radix UI Accordion. Поддерживает режимы `single` и `multiple`, управляемое и неуправляемое состояние.

---

## Использование

```tsx
import { AccordionRoot, AccordionItem, AccordionTrigger, AccordionContent } from 'vibe-ui-kit'

// Одна открытая секция за раз
<AccordionRoot type="single" collapsible>
  <AccordionItem value="item-1">
    <AccordionTrigger>Что такое vibe-ui-kit?</AccordionTrigger>
    <AccordionContent>React UI-кит на базе tailwind-variants.</AccordionContent>
  </AccordionItem>
  <AccordionItem value="item-2">
    <AccordionTrigger>Как установить?</AccordionTrigger>
    <AccordionContent>npm install vibe-ui-kit</AccordionContent>
  </AccordionItem>
</AccordionRoot>

// Несколько открытых одновременно
<AccordionRoot type="multiple">
  <AccordionItem value="a">
    <AccordionTrigger>Раздел A</AccordionTrigger>
    <AccordionContent>Содержимое A</AccordionContent>
  </AccordionItem>
  <AccordionItem value="b">
    <AccordionTrigger>Раздел B</AccordionTrigger>
    <AccordionContent>Содержимое B</AccordionContent>
  </AccordionItem>
</AccordionRoot>

// Управляемое состояние
<AccordionRoot type="single" value={open} onValueChange={setOpen}>
  <AccordionItem value="faq">
    <AccordionTrigger>FAQ</AccordionTrigger>
    <AccordionContent>Ответ на вопрос.</AccordionContent>
  </AccordionItem>
</AccordionRoot>
```

---

## Пропсы

### AccordionRoot

Принимает все пропсы `@radix-ui/react-accordion` Root. Ключевые:

| Проп            | Тип                        | По умолчанию | Описание                                    |
| --------------- | -------------------------- | ------------ | ------------------------------------------- |
| `type`          | `'single' \| 'multiple'`   | —            | Режим: одна или несколько открытых секций   |
| `collapsible`   | `boolean`                  | `false`      | Разрешить закрыть все секции (только single)|
| `value`         | `string \| string[]`       | —            | Управляемое состояние                        |
| `defaultValue`  | `string \| string[]`       | —            | Начальное значение (неуправляемый режим)    |
| `onValueChange` | `(value) => void`          | —            | Колбэк изменения                            |
| `className`     | `string`                   | —            | Дополнительные CSS-классы                   |

### AccordionItem

| Проп        | Тип      | Описание                          |
| ----------- | -------- | --------------------------------- |
| `value`     | `string` | Уникальный идентификатор секции   |
| `disabled`  | `boolean`| Отключить секцию                  |
| `className` | `string` | Дополнительные CSS-классы         |

### AccordionTrigger

Принимает все пропсы `<button>`. Чевронная иконка добавляется автоматически и поворачивается при открытии.

### AccordionContent

Принимает все пропсы `<div>`. Анимация открытия/закрытия встроена (`animate-accordion-down` / `animate-accordion-up`).

---

## Экспорты

```ts
import {
  AccordionRoot,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from 'vibe-ui-kit'

import type {
  AccordionRootProps,
  AccordionItemProps,
  AccordionTriggerProps,
  AccordionContentProps,
} from 'vibe-ui-kit'

// tv()-конфиги для расширения
import {
  accordionRoot,
  accordionItem,
  accordionTrigger,
  accordionContent,
  accordionContentInner,
} from 'vibe-ui-kit'
```

---

## Смотрите также

- [../props.md](../props.md) — variant, mode, size, disabled, icons
- `src/components/ui/Accordion/Accordion.tsx` — реализация
