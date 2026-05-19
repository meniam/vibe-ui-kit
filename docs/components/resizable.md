# Resizable

Изменяемые по размеру панели на базе `react-resizable-panels`. Экспортирует `ResizablePanelGroup`, `ResizablePanel` и стилизованный `ResizableHandle`.

---

## Использование

```tsx
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from 'vibe-ui-kit'

// Горизонтальное разбиение
<ResizablePanelGroup direction="horizontal" className="h-64 border rounded-lg">
  <ResizablePanel defaultSize={50}>
    <div className="p-4">Левая панель</div>
  </ResizablePanel>
  <ResizableHandle />
  <ResizablePanel defaultSize={50}>
    <div className="p-4">Правая панель</div>
  </ResizablePanel>
</ResizablePanelGroup>

// С визуальной рукояткой
<ResizablePanelGroup direction="horizontal" className="h-64 border rounded-lg">
  <ResizablePanel defaultSize={30} minSize={20}>
    <div className="p-4">Сайдбар</div>
  </ResizablePanel>
  <ResizableHandle withHandle />
  <ResizablePanel defaultSize={70}>
    <div className="p-4">Контент</div>
  </ResizablePanel>
</ResizablePanelGroup>

// Вертикальное разбиение
<ResizablePanelGroup direction="vertical" className="h-96 border rounded-lg">
  <ResizablePanel defaultSize={60}>
    <div className="p-4">Верхняя панель</div>
  </ResizablePanel>
  <ResizableHandle withHandle />
  <ResizablePanel defaultSize={40}>
    <div className="p-4">Нижняя панель</div>
  </ResizablePanel>
</ResizablePanelGroup>

// Три панели
<ResizablePanelGroup direction="horizontal" className="h-64">
  <ResizablePanel defaultSize={25} minSize={15}>...</ResizablePanel>
  <ResizableHandle />
  <ResizablePanel defaultSize={50}>...</ResizablePanel>
  <ResizableHandle withHandle />
  <ResizablePanel defaultSize={25} minSize={15}>...</ResizablePanel>
</ResizablePanelGroup>
```

---

## Пропсы

### ResizablePanelGroup

Реэкспорт `Group` из `react-resizable-panels`. Ключевые пропсы:

| Проп          | Тип                          | Описание                              |
| ------------- | ---------------------------- | ------------------------------------- |
| `direction`   | `'horizontal' \| 'vertical'` | Направление разбиения (обязательно)   |
| `className`   | `string`                     | Дополнительные классы                 |
| `onLayout`    | `(sizes: number[]) => void`  | Коллбэк при изменении размеров        |
| `autoSaveId`  | `string`                     | Ключ для сохранения размеров в storage |

### ResizablePanel

Реэкспорт `Panel` из `react-resizable-panels`. Ключевые пропсы:

| Проп          | Тип      | Описание                          |
| ------------- | -------- | --------------------------------- |
| `defaultSize` | `number` | Начальный размер в процентах      |
| `minSize`     | `number` | Минимальный размер в процентах    |
| `maxSize`     | `number` | Максимальный размер в процентах   |
| `collapsible` | `boolean`| Разрешает схлопывание панели      |
| `onResize`    | `(size: number) => void` | Коллбэк при изменении размера |

### ResizableHandle

Стилизованный разделитель между панелями.

| Проп         | Тип       | По умолчанию | Описание                                  |
| ------------ | --------- | ------------ | ----------------------------------------- |
| `withHandle` | `boolean` | `false`      | Показывает визуальную рукоятку (grip-иконка) |
| `className`  | `string`  | —            | Дополнительные классы                     |

---

## Экспорты

```ts
import { ResizablePanelGroup, ResizablePanel, ResizableHandle, resizableHandle } from 'vibe-ui-kit'
import type { ResizableHandleProps, ResizableHandleWithHandle } from 'vibe-ui-kit'
```

`ResizablePanelGroup` и `ResizablePanel` — прямые реэкспорты из `react-resizable-panels`.  
`resizableHandle` — `tv()`-конфиг для стилизации разделителя.

---

## Смотрите также

- `src/components/ui/Resizable/Resizable.tsx` — реализация
- [react-resizable-panels](https://github.com/bvaughn/react-resizable-panels) — документация библиотеки
