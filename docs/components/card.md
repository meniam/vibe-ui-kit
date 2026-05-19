# Card

Контейнер для группировки связанного контента с заголовком, описанием и действиями.

## Импорт

```tsx
import {
  Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter
} from 'vibe-ui-kit'
```

## Базовое использование

```tsx
<Card>
  <CardHeader>
    <CardTitle>Заголовок карточки</CardTitle>
    <CardDescription>Краткое описание содержимого</CardDescription>
  </CardHeader>
  <CardContent>
    <p>Основное содержимое карточки</p>
  </CardContent>
  <CardFooter className="flex justify-between">
    <Button mode="outline">Отмена</Button>
    <Button>Сохранить</Button>
  </CardFooter>
</Card>
```

## Пропсы Card

| Prop | Тип | Default | Описание |
|------|-----|---------|----------|
| variant | `default` \| `ghost` \| `raised` | `default` | Визуальный стиль |

## Варианты (variant)

| Variant | Описание | Применение |
|---------|----------|------------|
| `default` | Рамка + лёгкая тень | Стандартная карточка |
| `ghost` | Без рамки и тени | На фоне с границами |
| `raised` | Рамка + усиленная тень | Выделенный контент |

```tsx
<Card variant="default">
  <CardContent>Стандартная карточка</CardContent>
</Card>

<Card variant="ghost">
  <CardContent>Без обводки — для вложенности</CardContent>
</Card>

<Card variant="raised">
  <CardContent>Выделенная тень — важный блок</CardContent>
</Card>
```

## Составные части

| Компонент | Описание | Структура |
|-----------|----------|-----------|
| `Card` | Корневой контейнер | `div` с рамкой/тенью |
| `CardHeader` | Верхняя секция | padding 24px, gap между title/desc |
| `CardTitle` | Заголовок | `h3`, font-semibold |
| `CardDescription` | Подзаголовок | text-sm, text-default-500 |
| `CardContent` | Основное тело | padding 24px, без верхнего если есть Header |
| `CardFooter` | Нижняя секция | padding 24px, flex-контейнер |

## Комбинации

### Только с контентом

```tsx
<Card>
  <CardContent>
    <p>Карточка без заголовка</p>
  </CardContent>
</Card>
```

### С действиями

```tsx
<Card>
  <CardHeader>
    <CardTitle>Удалить проект?</CardTitle>
    <CardDescription>Это действие нельзя отменить</CardDescription>
  </CardHeader>
  <CardFooter className="gap-2">
    <Button mode="outline" className="flex-1">Отмена</Button>
    <Button variant="danger" className="flex-1">Удалить</Button>
  </CardFooter>
</Card>
```

### С формой

```tsx
<Card>
  <CardHeader>
    <CardTitle>Настройки профиля</CardTitle>
  </CardHeader>
  <CardContent className="space-y-4">
    <Field label="Имя">
      <Input placeholder="Ваше имя" />
    </Field>
    <Field label="Email">
      <Input type="email" />
    </Field>
  </CardContent>
  <CardFooter>
    <Button>Сохранить изменения</Button>
  </CardFooter>
</Card>
```

### С Alert

```tsx
<Card variant="raised">
  <CardHeader>
    <CardTitle>Важная информация</CardTitle>
  </CardHeader>
  <CardContent>
    <AlertRoot variant="warning">
      <AlertTitle>Внимание</AlertTitle>
      <AlertDescription>Проверьте данные перед сохранением</AlertDescription>
    </AlertRoot>
  </CardContent>
</Card>
```

## Сетка карточек

```tsx
<div className="grid grid-cols-3 gap-4">
  {items.map(item => (
    <Card key={item.id}>
      <CardHeader>
        <CardTitle>{item.name}</CardTitle>
      </CardHeader>
      <CardContent>{item.description}</CardContent>
    </Card>
  ))}
</div>
```
