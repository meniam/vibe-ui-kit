# InputGroup

Составное поле ввода: объединяет `<input>` или `<textarea>` с аддонами (текст, иконки, кнопки) в едином контейнере с общей рамкой и фокус-кольцом.

---

## Использование

```tsx
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
  InputGroupInput,
  InputGroupTextarea,
} from 'vibe-ui-kit'

// Префикс-текст
<InputGroup>
  <InputGroupAddon>
    <InputGroupText>https://</InputGroupText>
  </InputGroupAddon>
  <InputGroupInput placeholder="example.com" />
</InputGroup>

// Суффикс-кнопка
<InputGroup>
  <InputGroupInput placeholder="Поиск" />
  <InputGroupAddon align="inline-end">
    <InputGroupButton>Найти</InputGroupButton>
  </InputGroupAddon>
</InputGroup>

// Кнопка с иконкой слева
<InputGroup>
  <InputGroupAddon>
    <InputGroupButton mode="ghost" variant="default">
      <SearchIcon />
    </InputGroupButton>
  </InputGroupAddon>
  <InputGroupInput placeholder="Поиск..." />
</InputGroup>

// Блочный аддон сверху (заголовок поля)
<InputGroup>
  <InputGroupAddon align="block-start">
    <InputGroupText>Сообщение</InputGroupText>
  </InputGroupAddon>
  <InputGroupTextarea placeholder="Введите текст" />
</InputGroup>

// Варианты состояния
<InputGroup variant="danger">
  <InputGroupInput placeholder="Ошибка" />
</InputGroup>

// Отключённое поле
<InputGroup>
  <InputGroupInput disabled placeholder="Недоступно" />
</InputGroup>
```

---

## Компоненты

### InputGroup

Корневой контейнер. Задаёт цвет рамки и фокус-кольца.

| Проп        | Тип                  | По умолчанию | Описание           |
| ----------- | -------------------- | ------------ | ------------------ |
| `variant`   | `InputGroupVariant`  | `'default'`  | Цвет рамки         |
| `className` | `string`             | —            | Доп. классы        |

---

### InputGroupAddon

Панель слева, справа или сверху/снизу от поля. При клике вне `<button>` фокусирует вложенный `<input>`/`<textarea>`.

| Проп        | Тип                    | По умолчанию      | Описание                        |
| ----------- | ---------------------- | ----------------- | ------------------------------- |
| `align`     | `InputGroupAddonAlign` | `'inline-start'`  | Позиция аддона                  |
| `className` | `string`               | —                 | Доп. классы                     |

#### align — позиция аддона

| align          | Расположение                              |
| -------------- | ----------------------------------------- |
| `inline-start` | Слева от поля (по умолчанию)              |
| `inline-end`   | Справа от поля                            |
| `block-start`  | Над полем, на всю ширину, с нижней рамкой |
| `block-end`    | Под полем, на всю ширину, с верхней рамкой |

---

### InputGroupButton

Кнопка внутри аддона. Расширяет `ButtonProps` с дефолтами: `mode="ghost"`, `variant="default"`, `size="xs"`.

---

### InputGroupText

`<span>` для текста или иконок внутри аддона: `text-sm text-default-500`.

---

### InputGroupInput

`<input>` без видимой рамки, растягивается на свободное пространство.

| Проп        | Тип                    | По умолчанию | Описание          |
| ----------- | ---------------------- | ------------ | ----------------- |
| `size`      | `InputGroupInputSize`  | `'md'`       | xs, sm, md, lg, xl |
| `ref`       | `Ref<HTMLInputElement>` | —           | Ссылка на элемент |

---

### InputGroupTextarea

`<textarea>` без видимой рамки, растягивается на ширину контейнера, `resize-none`.

| Проп        | Тип                       | По умолчанию | Описание          |
| ----------- | ------------------------- | ------------ | ----------------- |
| `size`      | `InputGroupInputSize`     | `'md'`       | xs, sm, md, lg, xl |
| `ref`       | `Ref<HTMLTextAreaElement>` | —           | Ссылка на элемент |

---

## variant — цвет

| variant   | Использование          |
| --------- | ---------------------- |
| `default` | Стандартное поле       |
| `muted`   | Приглушённый фон       |
| `info`    | Информационный контекст |
| `success` | Успешная валидация     |
| `warning` | Предупреждение         |
| `danger`  | Ошибка                 |

При `has-[:disabled]` весь контейнер получает `opacity-60 bg-default-100 cursor-not-allowed`.

---

## Экспорты

```ts
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
  InputGroupInput,
  InputGroupTextarea,
} from 'vibe-ui-kit'

import type {
  InputGroupProps,
  InputGroupAddonProps,
  InputGroupButtonProps,
  InputGroupTextProps,
  InputGroupInputProps,
  InputGroupTextareaProps,
  InputGroupVariant,
  InputGroupAddonAlign,
  InputGroupInputSize,
} from 'vibe-ui-kit'

// tv()-конфиги
import { inputGroup, inputGroupAddon, inputGroupInput, inputGroupTextarea } from 'vibe-ui-kit'
```

---

## Смотрите также

- [input.md](input.md) — самостоятельное поле ввода
- [field.md](field.md) — обёртка с label и ошибкой
- [../props.md](../props.md) — variant, size, disabled
