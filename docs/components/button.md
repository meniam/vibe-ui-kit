# Button

Кнопка с поддержкой вариантов цвета (`variant`), режимов отображения (`mode`), иконок, состояний `loading`/`disabled`, и рендера как `<a>` при наличии `href`.

---

## Использование

```tsx
import { Button } from 'vibe-ui-kit'

// Базовое
<Button>Сохранить</Button>
<Button variant="danger" mode="outline">Удалить</Button>

// С иконками
<Button startIcon={<CheckIcon />}>Сохранить</Button>
<Button endIcon={<ArrowRightIcon />}>Далее</Button>

// Как ссылка
<Button href="/profile">Профиль</Button>
<Button href="https://example.com" target="_blank" mode="link">Внешняя</Button>

// Состояния
<Button loading>Сохранение...</Button>
<Button disabled>Отключена</Button>

// hoverVariant — hover-цвет отличается от базового
<Button mode="ghost" variant="default" hoverVariant="danger">Удалить</Button>
```

---

## Пропсы

| Проп           | Тип                  | По умолчанию | Описание                                                   |
| -------------- | -------------------- | ------------ | ---------------------------------------------------------- |
| `variant`      | `ButtonVariant`      | `'primary'`  | Цвет: default, primary, secondary, success, warning, danger, info, light, dark, muted |
| `mode`         | `ButtonMode`         | `'solid'`    | Режим: solid, outline, ghost, link, close, utility         |
| `size`         | `ButtonSize`         | `'md'`       | Размер: xs, sm, md, lg, xl                                 |
| `hoverVariant` | `ButtonVariant`      | —            | Переопределяет hover-цвет (solid, outline)                 |
| `loading`      | `boolean`            | `false`      | Спиннер вместо startIcon, cursor-wait, кнопка disabled     |
| `disabled`     | `boolean`            | `false`      | Отключает кнопку                                           |
| `startIcon`    | `ReactNode`          | —            | Иконка слева (заменяется спиннером при loading)            |
| `endIcon`      | `ReactNode`          | —            | Иконка справа                                              |
| `href`         | `string`             | —            | Рендер как `<a>`, активирует anchor-пропсы                 |
| `target`       | `string`             | —            | `_blank` и др. (для href)                                  |
| `tooltip`      | `string`             | —            | Текст тултипа (data-атрибуты)                              |
| `tooltipArrow` | `boolean`            | `false`      | Стрелка у тултипа                                          |
| `className`    | `string`             | —            | Дополнительные CSS-классы                                  |
| `children`     | `ReactNode`          | —            | Содержимое кнопки                                          |

---

## variant — цвет

| variant     | Использование                              |
| ----------- | ------------------------------------------ |
| `default`   | Нейтральные стандартные действия           |
| `primary`   | Главное действие: Сохранить, Отправить     |
| `secondary` | Второстепенное: Отмена, Назад              |
| `success`   | Успех: Активировать, Опубликовать          |
| `warning`   | Предупреждение: Редактировать              |
| `danger`    | Опасное действие: Удалить, Отклонить       |
| `info`      | Информационное: Настройки, Справка         |
| `light`     | Минимальный визуальный вес                 |
| `dark`      | Тёмный контрастный акцент                  |
| `muted`     | Приглушённое, второстепенное               |

---

## mode — режим

| mode      | Описание                                          |
| --------- | ------------------------------------------------- |
| `solid`   | Залитый фон — главное действие                    |
| `outline` | Прозрачный фон, цветная рамка — вторичный акцент  |
| `ghost`   | Прозрачный, заливка при hover — третичные действия |
| `link`    | Ссылка, underline при hover                       |
| `close`   | Круглая кнопка × для закрытия                     |
| `utility` | Квадратная иконочная кнопка, нет padding/height   |

---

## size

| size | Высота | Текст   |
| ---- | ------ | ------- |
| xs   | h-8    | text-xs |
| sm   | h-9    | text-sm |
| md   | h-10   | text-md |
| lg   | h-11   | text-lg |
| xl   | h-12   | text-xl |

Высота соответствует Input — для выравнивания в формах.

---

## Состояния

### disabled

`opacity-50 cursor-not-allowed`. Для `<a>` — добавляется `aria-disabled="true"` + pointer-events через CSS.

### loading

- `cursor-wait`
- Кнопка считается disabled
- `startIcon` заменяется на `<LoadingSpinner />`
- Padding корректируется под спиннер через compound variants:

  | size | padding |
  | ---- | ------- |
  | xs   | px-1.5  |
  | sm   | px-2.5  |
  | md   | px-3.5  |
  | lg   | px-5.5  |
  | xl   | px-7.5  |

---

## hoverVariant

Переопределяет hover-цвет для `solid` и `outline`. Полезно для деструктивных действий в нейтральном контексте:

```tsx
// кнопка нейтральная в покое, при hover становится красной
<Button mode="ghost" variant="default" hoverVariant="danger">
  Удалить
</Button>

// outline-кнопка с нестандартным hover
<Button mode="outline" variant="default" hoverVariant="primary">
  Подтвердить
</Button>
```

---

## Иконки

```tsx
// иконки как ReactNode — любая svg-библиотека
<Button startIcon={<TrashIcon className="w-4 h-4" />}>Удалить</Button>

// utility mode — только иконка, без текста
<Button mode="utility" variant="danger">
  <TrashIcon />
</Button>
```

Иконка оборачивается компонентом в `<span data-icon="true">`. CSS `[&_[data-icon]]:w-4 [&_[data-icon]]:h-4` размеры задаёт автоматически.

---

## Типовые паттерны действий

| Действие      | variant   | mode    |
| ------------- | --------- | ------- |
| Сохранить     | success   | solid   |
| Отменить      | default   | outline |
| Добавить      | success   | solid   |
| Удалить       | danger    | outline |
| Изменить      | warning   | solid   |
| Просмотр      | default   | outline |
| Назад         | default   | outline |
| Экспорт       | default   | outline |
| Настройки     | default   | outline |
| Закрыть (×)   | default   | close   |

---

## Экспорты

```ts
import { Button, button } from 'vibe-ui-kit'
import type { ButtonProps, ButtonVariant, ButtonMode, ButtonSize } from 'vibe-ui-kit'
```

`button` — экспортированный `tv()`-конфиг для расширения в других компонентах.

---

## Смотрите также

- [../props.md](../props.md) — variant, mode, size, disabled, icons
- [../colors.md](../colors.md) — цветовая палитра
- `src/components/Button/Button.tsx` — реализация
