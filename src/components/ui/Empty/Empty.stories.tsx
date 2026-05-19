import type { Meta, StoryObj } from '@storybook/react'

import { Empty } from './Empty'

import { Button } from '@/components/ui/Button'

const InboxIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M2.25 13.5h3.86a2.25 2.25 0 0 1 2.012 1.244l.256.512a2.25 2.25 0 0 0 2.013 1.244h3.218a2.25 2.25 0 0 0 2.013-1.244l.256-.512a2.25 2.25 0 0 1 2.013-1.244h3.859m-19.5.338V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18v-4.162c0-.224-.034-.447-.1-.661L19.24 5.338a2.25 2.25 0 0 0-2.15-1.588H6.911a2.25 2.25 0 0 0-2.15 1.588L2.1 13.177a2.25 2.25 0 0 0-.1.661Z"
    />
  </svg>
)

const FolderIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M2.25 12.75V12A2.25 2.25 0 0 1 4.5 9.75h15A2.25 2.25 0 0 1 21.75 12v.75m-8.69-6.44-2.12-2.12a1.5 1.5 0 0 0-1.061-.44H4.5A2.25 2.25 0 0 0 2.25 6v12a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9a2.25 2.25 0 0 0-2.25-2.25h-5.379a1.5 1.5 0 0 1-1.06-.44Z"
    />
  </svg>
)

const meta: Meta<typeof Empty> = {
  title: 'Components/Empty',
  component: Empty,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Заглушка для пустых состояний списков, таблиц и разделов. Отображает иконку, заголовок, описание и опциональный CTA.

Принимает слоты через пропы:

| проп | описание |
|------|----------|
| \`icon\` | SVG-иконка, масштабируется по \`size\` |
| \`title\` | заголовок пустого состояния |
| \`description\` | пояснительный текст (ограничен \`max-w-sm\`) |
| \`action\` | кнопка или другой интерактивный элемент |
| \`children\` | произвольный контент после action |

**size** управляет padding, gap и размером шрифта: \`xs\` — компактный (для таблиц), \`md\` — стандартный, \`xl\` — для полноэкранных пустых страниц.
        `,
      },
    },
  },
  argTypes: {
    size: {
      description: 'Размер компонента: влияет на padding, gap и размер иконки/текста.',
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
      table: {
        defaultValue: { summary: 'md' },
        type: { summary: 'EmptySize' },
      },
    },
    icon: {
      description: 'SVG-иконка. Авто-масштабируется по `size` через CSS-селектор `[&_svg]`.',
      control: false,
    },
    title: {
      description: 'Заголовок пустого состояния.',
      control: 'text',
    },
    description: {
      description: 'Пояснительный текст под заголовком. Ограничен шириной `max-w-sm`.',
      control: 'text',
    },
    action: {
      description: 'CTA-элемент (кнопка, ссылка). Рендерится после description с отступом `mt-1`.',
      control: false,
    },
    children: {
      description: 'Произвольный контент после action.',
      control: false,
    },
    className: {
      description: 'Дополнительные CSS-классы для корневого элемента.',
      control: 'text',
    },
  },
}

export default meta
type Story = StoryObj<typeof Empty>

// ── Default ───────────────────────────────────────────────────────────────────

export const Default: Story = {
  name: 'Playground — базовое состояние',
  parameters: {
    docs: {
      description: {
        story:
          'Минимальный вариант без иконки. Используй Controls для изменения size, title и description.',
      },
    },
  },
  args: {
    title: 'Ничего не найдено',
    description: 'Попробуйте изменить параметры поиска.',
    size: 'md',
  },
}

// ── With icon ─────────────────────────────────────────────────────────────────

export const WithIcon: Story = {
  name: 'Icon — с иконкой',
  parameters: {
    docs: {
      description: {
        story:
          'Пустое состояние с тематической иконкой. Иконка отображается серым цветом (`text-default-300`) и масштабируется согласно `size`.',
      },
    },
  },
  render: () => (
    <Empty
      icon={<InboxIcon />}
      title="Входящие пусты"
      description="Когда вам напишут — сообщения появятся здесь."
    />
  ),
}

// ── With action ───────────────────────────────────────────────────────────────

export const WithAction: Story = {
  name: 'Action — с кнопкой действия',
  parameters: {
    docs: {
      description: {
        story:
          'Пустое состояние с CTA. Используй `action` для первичного действия — «Создать», «Добавить», «Импортировать».',
      },
    },
  },
  render: () => (
    <Empty
      icon={<FolderIcon />}
      title="Нет проектов"
      description="Создайте первый проект чтобы начать работу."
      action={<Button variant="primary">Создать проект</Button>}
    />
  ),
}

// ── Full example ──────────────────────────────────────────────────────────────

export const FullExample: Story = {
  name: 'Pattern — в рамке блока',
  parameters: {
    docs: {
      description: {
        story:
          'Пустое состояние внутри карточки с рамкой — типичный вариант для виджетов и секций дашборда.',
      },
    },
  },
  render: () => (
    <div className="rounded-lg border border-default-200 w-80">
      <Empty
        icon={<InboxIcon />}
        title="Нет уведомлений"
        description="Все уведомления будут отображаться здесь. Пока что тут пусто."
        action={
          <Button variant="primary" mode="outline" size="sm">
            Обновить
          </Button>
        }
      />
    </div>
  ),
}

// ── All sizes ─────────────────────────────────────────────────────────────────

export const AllSizes: Story = {
  name: 'Sizes — все размеры',
  parameters: {
    docs: {
      description: {
        story:
          'Пять размеров: `xs` — компактный для строк таблиц, `sm`/`md` — для секций, `lg`/`xl` — для полноэкранных пустых страниц. Размер иконки и шрифта масштабируются автоматически.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col divide-y divide-default-200">
      {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((s) => (
        <Empty
          key={s}
          size={s}
          icon={<InboxIcon />}
          title={`Размер ${s}`}
          description="Описание пустого состояния."
        />
      ))}
    </div>
  ),
}
