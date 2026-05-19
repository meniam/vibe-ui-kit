# Accordion

Раскрывающиеся секции на базе Radix UI. Режимы `single` и `multiple`, управляемое/неуправляемое состояние, встроенная анимация.

## Import

```tsx
import {
  AccordionRoot,
  AccordionItem,
  AccordionTrigger,
  AccordionContent
} from 'vibe-ui-kit'
```

## Usage

```tsx
// Одна секция за раз
<AccordionRoot type="single" collapsible>
  <AccordionItem value="item-1">
    <AccordionTrigger>Заголовок</AccordionTrigger>
    <AccordionContent>Содержимое секции</AccordionContent>
  </AccordionItem>
</AccordionRoot>

// Несколько секций одновременно
<AccordionRoot type="multiple">
  <AccordionItem value="a">
    <AccordionTrigger>Секция A</AccordionTrigger>
    <AccordionContent>Содержимое A</AccordionContent>
  </AccordionItem>
</AccordionRoot>
```

## Props

### AccordionRoot

| Проп | Тип | По умолчанию | Описание |
|------|-----|--------------|----------|
| `type` | `'single' \| 'multiple'` | — | Режим работы |
| `collapsible` | `boolean` | `false` | Разрешить закрыть все (для `single`) |
| `value` | `string \| string[]` | — | Управляемое состояние |
| `defaultValue` | `string \| string[]` | — | Начальное значение |
| `onValueChange` | `(value) => void` | — | Колбэк изменения |
| `className` | `string` | — | CSS-классы |

### AccordionItem

| Проп | Тип | Описание |
|------|-----|----------|
| `value` | `string` | Уникальный ID секции |
| `disabled` | `boolean` | Отключить секцию |
| `className` | `string` | CSS-классы |

### AccordionTrigger / AccordionContent

Наследуют пропсы `button` и `div` соответственно. Trigger содержит автоматический чеврон с поворотом. Content имеет встроенную анимацию.

## Examples

### Управляемое состояние

```tsx
const [open, setOpen] = useState('section-1')

<AccordionRoot type="single" value={open} onValueChange={setOpen}>
  <AccordionItem value="section-1">
    <AccordionTrigger>Первая</AccordionTrigger>
    <AccordionContent>Контент</AccordionContent>
  </AccordionItem>
  <AccordionItem value="section-2">
    <AccordionTrigger>Вторая</AccordionTrigger>
    <AccordionContent>Контент</AccordionContent>
  </AccordionItem>
</AccordionRoot>
```

### FAQ с отключенным пунктом

```tsx
<AccordionRoot type="single" collapsible defaultValue="faq-1">
  <AccordionItem value="faq-1">
    <AccordionTrigger>Как установить?</AccordionTrigger>
    <AccordionContent>npm install vibe-ui-kit</AccordionContent>
  </AccordionItem>
  <AccordionItem value="faq-2" disabled>
    <AccordionTrigger>В разработке</AccordionTrigger>
    <AccordionContent>Скоро будет доступно</AccordionContent>
  </AccordionItem>
</AccordionRoot>
```
