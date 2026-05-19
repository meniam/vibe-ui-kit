import type { Meta, StoryObj } from '@storybook/react'

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from './Table'

const meta: Meta<typeof Table> = {
  title: 'Components/Table',
  component: Table,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Семантическая HTML-таблица с адаптивной горизонтальной прокруткой.

\`Table\` автоматически оборачивается в \`div\` с \`overflow-auto\` — горизонтальная прокрутка работает из коробки. Нет вариантов или размеров, стиль фиксирован.

**Составной API:**

| Компонент | HTML-тег | Назначение |
|-----------|----------|------------|
| \`Table\` | \`<table>\` | Корневой контейнер |
| \`TableHeader\` | \`<thead>\` | Секция заголовков |
| \`TableBody\` | \`<tbody>\` | Тело таблицы |
| \`TableFooter\` | \`<tfoot>\` | Итоговая строка |
| \`TableRow\` | \`<tr>\` | Строка; поддерживает \`data-[state=selected]\` |
| \`TableHead\` | \`<th>\` | Ячейка заголовка |
| \`TableCell\` | \`<td>\` | Ячейка данных |
| \`TableCaption\` | \`<caption>\` | Подпись таблицы |
        `,
      },
    },
  },
  argTypes: {
    className: {
      description: 'Дополнительные CSS-классы для корневого `<table>`.',
      control: 'text',
      table: {
        type: { summary: 'string' },
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof Table>

const invoices = [
  { id: 'INV001', status: 'Оплачен', method: 'Карта', amount: '₽25 000' },
  { id: 'INV002', status: 'Ожидание', method: 'Перевод', amount: '₽15 500' },
  { id: 'INV003', status: 'Отменён', method: 'Карта', amount: '₽8 900' },
  { id: 'INV004', status: 'Оплачен', method: 'Наличные', amount: '₽42 000' },
]

export const Default: Story = {
  name: 'Default — полная таблица',
  parameters: {
    docs: {
      description: {
        story:
          'Полная структура: `TableHeader`, `TableBody`, `TableFooter` и `TableCaption`. Итоговая строка в `TableFooter` выделяется фоном.',
      },
    },
  },
  render: () => (
    <Table>
      <TableCaption>Список последних счетов</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Счёт</TableHead>
          <TableHead>Статус</TableHead>
          <TableHead>Метод</TableHead>
          <TableHead className="text-right">Сумма</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((inv) => (
          <TableRow key={inv.id}>
            <TableCell className="font-medium">{inv.id}</TableCell>
            <TableCell>{inv.status}</TableCell>
            <TableCell>{inv.method}</TableCell>
            <TableCell className="text-right">{inv.amount}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Итого</TableCell>
          <TableCell className="text-right">₽91 400</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  ),
}

export const Selectable: Story = {
  name: 'Selected row — выделенная строка',
  parameters: {
    docs: {
      description: {
        story:
          'Передай `data-state="selected"` на `TableRow` для визуального выделения строки. Используй в таблицах с выбором строк.',
      },
    },
  },
  render: () => (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Имя</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Роль</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow data-state="selected">
          <TableCell className="font-medium">Иван Иванов</TableCell>
          <TableCell>ivan@example.com</TableCell>
          <TableCell>Администратор</TableCell>
        </TableRow>
        <TableRow>
          <TableCell className="font-medium">Мария Петрова</TableCell>
          <TableCell>maria@example.com</TableCell>
          <TableCell>Пользователь</TableCell>
        </TableRow>
        <TableRow>
          <TableCell className="font-medium">Алексей Сидоров</TableCell>
          <TableCell>alexey@example.com</TableCell>
          <TableCell>Редактор</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
}

export const SimpleTable: Story = {
  name: 'Simple — без футера и caption',
  parameters: {
    docs: {
      description: {
        story:
          'Минимальная таблица без `TableFooter` и `TableCaption` — подходит для компактных списков данных.',
      },
    },
  },
  render: () => (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Ключ</TableHead>
          <TableHead>Значение</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell className="font-medium font-mono text-xs">NODE_ENV</TableCell>
          <TableCell>production</TableCell>
        </TableRow>
        <TableRow>
          <TableCell className="font-medium font-mono text-xs">API_URL</TableCell>
          <TableCell>https://api.example.com</TableCell>
        </TableRow>
        <TableRow>
          <TableCell className="font-medium font-mono text-xs">PORT</TableCell>
          <TableCell>3000</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
}
