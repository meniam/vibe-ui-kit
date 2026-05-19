# Dialog

Модальное диалоговое окно на базе Radix UI Dialog с затемнением и фокус-ловушкой.

## Импорт

```tsx
import {
  DialogRoot, DialogTrigger, DialogContent,
  DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose
} from 'vibe-ui-kit'
```

## Базовое использование

```tsx
<DialogRoot>
  <DialogTrigger asChild>
    <Button>Открыть диалог</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Заголовок</DialogTitle>
      <DialogDescription>Описание действия или контекста</DialogDescription>
    </DialogHeader>
    <div className="py-4">
      <p>Содержимое диалога</p>
    </div>
    <DialogFooter>
      <Button mode="outline">Отмена</Button>
      <Button>Сохранить</Button>
    </DialogFooter>
  </DialogContent>
</DialogRoot>
```

## Компоненты

| Компонент | Назначение | Примечание |
|-----------|------------|------------|
| `DialogRoot` | Корневой контейнер | Управляет состоянием `open` |
| `DialogTrigger` | Триггер открытия | Используй `asChild` для кастомного элемента |
| `DialogContent` | Тело диалога | Рендерится через Portal поверх Overlay |
| `DialogHeader` | Верхняя секция | Для заголовка и описания |
| `DialogTitle` | Заголовок | Обязателен для доступности |
| `DialogDescription` | Описание | Под заголовком |
| `DialogFooter` | Нижняя секция | Для кнопок действий |
| `DialogClose` | Кнопка закрытия | Можно обернуть в свой компонент |

## Управляемый режим

```tsx
const [open, setOpen] = React.useState(false)

<DialogRoot open={open} onOpenChange={setOpen}>
  <DialogTrigger asChild>
    <Button>Создать</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Новый элемент</DialogTitle>
    </DialogHeader>
    <form onSubmit={(e) => { e.preventDefault(); setOpen(false); }}>
      <Input placeholder="Название" />
      <DialogFooter>
        <Button type="button" mode="outline" onClick={() => setOpen(false)}>
          Отмена
        </Button>
        <Button type="submit">Создать</Button>
      </DialogFooter>
    </form>
  </DialogContent>
</DialogRoot>
```

## Пропсы DialogContent

| Prop | Тип | Default | Описание |
|------|-----|---------|----------|
| size | `sm` \| `md` \| `lg` \| `xl` \| `full` | `md` | Максимальная ширина |
| showClose | `boolean` | `true` | Показывать кнопку закрытия |

## Размеры

| size | Ширина | Применение |
|------|--------|------------|
| sm | max-w-sm | Простые подтверждения |
| md | max-w-md | Стандартные формы |
| lg | max-w-lg | Сложные формы |
| xl | max-w-xl | Детальные данные |
| full | max-w-full | Полноэкранные |

## С формой

```tsx
<DialogContent>
  <DialogHeader>
    <DialogTitle>Редактировать профиль</DialogTitle>
  </DialogHeader>
  <div className="space-y-4 py-4">
    <Field label="Имя">
      <Input defaultValue="Иван" />
    </Field>
    <Field label="Email">
      <Input type="email" defaultValue="ivan@example.com" />
    </Field>
  </div>
  <DialogFooter>
    <DialogClose asChild>
      <Button mode="outline">Отмена</Button>
    </DialogClose>
    <Button onClick={handleSave}>Сохранить</Button>
  </DialogFooter>
</DialogContent>
```

## Подтверждение удаления

```tsx
<DialogRoot>
  <DialogTrigger asChild>
    <Button variant="danger">Удалить</Button>
  </DialogTrigger>
  <DialogContent size="sm">
    <DialogHeader>
      <DialogTitle>Удалить файл?</DialogTitle>
      <DialogDescription>Это действие нельзя отменить</DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <DialogClose asChild>
        <Button mode="outline">Отмена</Button>
      </DialogClose>
      <Button variant="danger" onClick={handleDelete}>
        Удалить
      </Button>
    </DialogFooter>
  </DialogContent>
</DialogRoot>
```

## Без кнопки закрытия

```tsx
<DialogContent showClose={false}>
  {/* ... */}
</DialogContent>
```

## Alert Dialog (деструктивные действия)

Для критических подтверждений используйте AlertDialog — он блокирует взаимодействие с остальным интерфейсом до получения ответа:

```tsx
import {
  AlertDialogRoot, AlertDialogTrigger, AlertDialogContent,
  AlertDialogHeader, AlertDialogTitle, AlertDialogDescription,
  AlertDialogFooter, AlertDialogAction, AlertDialogCancel
} from 'vibe-ui-kit'

<AlertDialogRoot>
  <AlertDialogTrigger asChild>
    <Button variant="danger">Удалить аккаунт</Button>
  </AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Удалить аккаунт?</AlertDialogTitle>
      <AlertDialogDescription>
        Все данные будут удалены безвозвратно
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel asChild>
        <Button mode="outline">Отмена</Button>
      </AlertDialogCancel>
      <AlertDialogAction asChild>
        <Button variant="danger">Удалить</Button>
      </AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialogRoot>
```

## Отличие Dialog от AlertDialog

| | Dialog | AlertDialog |
|--|--------|-------------|
| Закрытие по Esc | Да | Нет |
| Закрытие по оверлею | Да | Нет |
| Назначение | Информация/формы | Критические действия |
| Кнопки | Гибкие | Action + Cancel |
