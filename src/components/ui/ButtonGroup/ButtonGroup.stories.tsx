import type { Meta, StoryObj } from '@storybook/react'

import { ButtonGroup } from './ButtonGroup'

import { Button } from '@/components/ui/Button'

const meta: Meta<typeof ButtonGroup> = {
  title: 'Components/ButtonGroup',
  component: ButtonGroup,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Контейнер для группировки кнопок в единый визуальный блок.

Автоматически скругляет только крайние углы у первого и последнего дочернего элемента, убирает скругление у промежуточных и накладывает соседние границы через отрицательный отступ (\`-ml-px\` / \`-mt-px\`).

Используй для пагинации, тулбаров с действиями, переключателей вида и любых наборов связанных кнопок.

| orientation | описание |
|-------------|----------|
| \`horizontal\` | горизонтальная группа (по умолчанию) |
| \`vertical\` | вертикальная группа |
        `,
      },
    },
  },
  argTypes: {
    orientation: {
      description: 'Направление группы кнопок.',
      control: 'select',
      options: ['horizontal', 'vertical'],
      table: {
        defaultValue: { summary: 'horizontal' },
        type: { summary: 'ButtonGroupOrientation' },
      },
    },
    className: {
      description: 'Дополнительные CSS-классы для контейнера.',
      control: 'text',
    },
  },
}

export default meta
type Story = StoryObj<typeof ButtonGroup>

// ── Default ───────────────────────────────────────────────────────────────────

export const Default: Story = {
  name: 'Default — горизонтальная пагинация',
  parameters: {
    docs: {
      description: {
        story:
          'Типичное использование: пагинация с кнопками «Назад» / страницы / «Далее». Кнопки объединяются в единый блок с общими границами.',
      },
    },
  },
  render: () => (
    <ButtonGroup>
      <Button variant="default" mode="outline">
        Назад
      </Button>
      <Button variant="default" mode="outline">
        1
      </Button>
      <Button variant="default" mode="outline">
        2
      </Button>
      <Button variant="default" mode="outline">
        3
      </Button>
      <Button variant="default" mode="outline">
        Далее
      </Button>
    </ButtonGroup>
  ),
}

// ── With Variants ─────────────────────────────────────────────────────────────

export const WithVariants: Story = {
  name: 'Mixed Variants — разные варианты кнопок',
  parameters: {
    docs: {
      description: {
        story:
          'Кнопки с разными `variant` внутри одной группы. Используй для тулбаров, где деструктивное действие выделено цветом.',
      },
    },
  },
  render: () => (
    <ButtonGroup>
      <Button variant="default" mode="outline">
        Копировать
      </Button>
      <Button variant="default" mode="outline">
        Вставить
      </Button>
      <Button variant="danger" mode="outline">
        Удалить
      </Button>
    </ButtonGroup>
  ),
}

// ── Vertical ──────────────────────────────────────────────────────────────────

export const Vertical: Story = {
  name: 'Vertical — вертикальная группа',
  parameters: {
    docs: {
      description: {
        story:
          '`orientation="vertical"` — кнопки выстраиваются в столбец. Скругления и отрицательные отступы адаптируются под вертикальное направление.',
      },
    },
  },
  render: () => (
    <ButtonGroup orientation="vertical">
      <Button variant="default" mode="outline">
        Верх
      </Button>
      <Button variant="default" mode="outline">
        Центр
      </Button>
      <Button variant="default" mode="outline">
        Низ
      </Button>
    </ButtonGroup>
  ),
}

// ── Solid Group ───────────────────────────────────────────────────────────────

export const SolidGroup: Story = {
  name: 'Solid — залитая группа',
  parameters: {
    docs: {
      description: {
        story:
          'Группа с залитыми кнопками. Одна кнопка выделена как активная через `variant="primary"`, остальные нейтральны.',
      },
    },
  },
  render: () => (
    <ButtonGroup>
      <Button variant="default" mode="solid">
        День
      </Button>
      <Button variant="primary" mode="solid">
        Неделя
      </Button>
      <Button variant="default" mode="solid">
        Месяц
      </Button>
    </ButtonGroup>
  ),
}
