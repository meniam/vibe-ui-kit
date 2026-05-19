# ButtonGroup

Контейнер для группировки кнопок в единый визуальный блок. Убирает зазоры между соседними кнопками и сглаживает внутренние скруглённые углы, оставляя скругления только на крайних элементах.

---

## Использование

```tsx
import { ButtonGroup } from 'vibe-ui-kit'
import { Button } from 'vibe-ui-kit'

// Горизонтальная группа (по умолчанию)
<ButtonGroup>
  <Button variant="default" mode="outline">Назад</Button>
  <Button variant="default" mode="outline">1</Button>
  <Button variant="default" mode="outline">2</Button>
  <Button variant="default" mode="outline">3</Button>
  <Button variant="default" mode="outline">Далее</Button>
</ButtonGroup>

// Вертикальная группа
<ButtonGroup orientation="vertical">
  <Button variant="default" mode="outline">Верх</Button>
  <Button variant="default" mode="outline">Центр</Button>
  <Button variant="default" mode="outline">Низ</Button>
</ButtonGroup>

// Смешанные варианты
<ButtonGroup>
  <Button variant="default" mode="outline">Копировать</Button>
  <Button variant="default" mode="outline">Вставить</Button>
  <Button variant="danger" mode="outline">Удалить</Button>
</ButtonGroup>
```

---

## Пропсы

| Проп          | Тип                      | По умолчанию   | Описание                     |
| ------------- | ------------------------ | -------------- | ---------------------------- |
| `orientation` | `ButtonGroupOrientation` | `'horizontal'` | Направление группы           |
| `className`   | `string`                 | —              | Дополнительные CSS-классы    |
| `children`    | `ReactNode`              | —              | Кнопки или другие элементы   |

Принимает все стандартные HTML-атрибуты `<div>`.

---

## orientation

| orientation    | Поведение                                                        |
| -------------- | ---------------------------------------------------------------- |
| `horizontal`   | `flex-row`, -ml-px между элементами, скругления по бокам        |
| `vertical`     | `flex-col`, -mt-px между элементами, скругления сверху и снизу  |

---

## Как работает

`ButtonGroup` использует CSS-селекторы `[&>*:first-child]`, `[&>*:last-child]`, `[&>*:not(:first-child)]` для:

- Сброса внутренних скруглений: `rounded-r-none` у первого, `rounded-l-none` у последнего, `rounded-none` у промежуточных
- Отрицательного отступа (`-ml-px` / `-mt-px`) для устранения двойных границ
- Поднятия `z-index` при hover и focus (`[&>*:hover]:z-10 [&>*:focus-visible]:z-10`)

Работает с любыми элементами, не только с `Button`.

---

## Экспорты

```ts
import { ButtonGroup } from 'vibe-ui-kit'
import type { ButtonGroupProps, ButtonGroupOrientation } from 'vibe-ui-kit'

// tv()-конфиг
import { buttonGroup } from 'vibe-ui-kit'
```

---

## Смотрите также

- [button.md](button.md) — компонент Button
- `src/components/ui/ButtonGroup/ButtonGroup.tsx` — реализация
