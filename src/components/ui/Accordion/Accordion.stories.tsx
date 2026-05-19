import type { Meta, StoryObj } from '@storybook/react'

import { AccordionContent, AccordionItem, AccordionRoot, AccordionTrigger } from './Accordion'

const meta: Meta<typeof AccordionRoot> = {
  title: 'Components/Accordion',
  component: AccordionRoot,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Раскрывающийся список секций на базе Radix UI Accordion.

**Составной API:**
- \`AccordionRoot\` — корневой контейнер, принимает \`type="single"\` или \`type="multiple"\`
- \`AccordionItem\` — отдельная секция, обязателен prop \`value\`
- \`AccordionTrigger\` — кнопка-заголовок с анимированной иконкой шеврона
- \`AccordionContent\` — тело секции с анимацией раскрытия/закрытия

В режиме \`single\` одновременно открыта только одна секция; prop \`collapsible\` позволяет закрыть её повторным кликом. В режиме \`multiple\` можно открыть несколько секций одновременно.

Variant / mode / size не предусмотрены — стиль фиксирован.
        `,
      },
    },
  },
  argTypes: {
    type: {
      description: 'Режим работы аккордеона: одна открытая секция или несколько.',
      control: 'select',
      options: ['single', 'multiple'],
      table: {
        defaultValue: { summary: 'single' },
        type: { summary: "'single' | 'multiple'" },
      },
    },
    collapsible: {
      description: 'Для `type="single"` — разрешает закрыть открытую секцию повторным кликом.',
      control: 'boolean',
      table: {
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' },
      },
    },
    disabled: {
      description: 'Отключает весь аккордеон. Также можно отключить отдельный `AccordionItem`.',
      control: 'boolean',
      table: {
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' },
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof AccordionRoot>

const items = [
  {
    value: 'item-1',
    trigger: 'Что такое vibe-ui-kit?',
    content: 'Библиотека UI-компонентов на основе shadcn/ui с tailwind-variants.',
  },
  {
    value: 'item-2',
    trigger: 'Как установить?',
    content: 'Запустите npm install vibe-ui-kit и импортируйте нужные компоненты.',
  },
  {
    value: 'item-3',
    trigger: 'Поддерживается ли TypeScript?',
    content: 'Да, все компоненты полностью типизированы с экспортируемыми типами.',
  },
]

// ── Default ───────────────────────────────────────────────────────────────────

export const Default: Story = {
  name: 'Default — одна секция',
  parameters: {
    docs: {
      description: {
        story: 'Минимальный пример: аккордеон с одной секцией в режиме `single collapsible`.',
      },
    },
  },
  render: () => (
    <AccordionRoot type="single" collapsible className="w-96">
      <AccordionItem value="item-1">
        <AccordionTrigger>Что такое vibe-ui-kit?</AccordionTrigger>
        <AccordionContent>Библиотека UI-компонентов на основе tailwind-variants.</AccordionContent>
      </AccordionItem>
    </AccordionRoot>
  ),
}

// ── Single ────────────────────────────────────────────────────────────────────

export const Single: Story = {
  name: 'Single — одна открытая секция',
  parameters: {
    docs: {
      description: {
        story:
          '`type="single"` — в каждый момент времени открыта не более одной секции. `collapsible` позволяет закрыть её повторным кликом. Используй для FAQ и настроек.',
      },
    },
  },
  render: () => (
    <AccordionRoot type="single" collapsible className="w-96">
      {items.map((item) => (
        <AccordionItem key={item.value} value={item.value}>
          <AccordionTrigger>{item.trigger}</AccordionTrigger>
          <AccordionContent>{item.content}</AccordionContent>
        </AccordionItem>
      ))}
    </AccordionRoot>
  ),
}

// ── Multiple ──────────────────────────────────────────────────────────────────

export const Multiple: Story = {
  name: 'Multiple — несколько открытых секций',
  parameters: {
    docs: {
      description: {
        story:
          '`type="multiple"` — можно одновременно раскрыть любое количество секций. Подходит для панелей с фильтрами или детальными настройками.',
      },
    },
  },
  render: () => (
    <AccordionRoot type="multiple" className="w-96">
      {items.map((item) => (
        <AccordionItem key={item.value} value={item.value}>
          <AccordionTrigger>{item.trigger}</AccordionTrigger>
          <AccordionContent>{item.content}</AccordionContent>
        </AccordionItem>
      ))}
    </AccordionRoot>
  ),
}

// ── Disabled ──────────────────────────────────────────────────────────────────

export const Disabled: Story = {
  name: 'State — disabled item',
  parameters: {
    docs: {
      description: {
        story:
          'Prop `disabled` на `AccordionItem` блокирует отдельную секцию: триггер становится недоступным для кликов и фокуса.',
      },
    },
  },
  render: () => (
    <AccordionRoot type="single" collapsible className="w-96">
      <AccordionItem value="item-1">
        <AccordionTrigger>Доступный пункт</AccordionTrigger>
        <AccordionContent>Этот пункт можно открыть.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2" disabled>
        <AccordionTrigger>Недоступный пункт</AccordionTrigger>
        <AccordionContent>Этот пункт недоступен.</AccordionContent>
      </AccordionItem>
    </AccordionRoot>
  ),
}
