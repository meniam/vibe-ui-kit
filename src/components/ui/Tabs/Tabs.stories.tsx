import type { Meta, StoryObj } from '@storybook/react'

import { TabsContent, TabsList, TabsRoot, TabsTrigger } from './Tabs'

const meta: Meta<typeof TabsRoot> = {
  title: 'Components/Tabs',
  component: TabsRoot,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Вкладки на основе Radix UI Tabs с поддержкой variant, mode и size.

**variant** задаёт цвет активной вкладки, **mode** — визуальный стиль всей полосы вкладок. Все три значения передаются через React Context — достаточно задать их один раз на \`TabsRoot\`.

| mode | описание |
|------|----------|
| \`solid\` | активная вкладка с заливкой на белом фоне |
| \`underline\` | подчёркивание активной вкладки |
| \`pill\` | активная вкладка как «таблетка» |

**Составной API:**
- \`TabsRoot\` — корневой контейнер; хранит контекст variant/mode/size
- \`TabsList\` — полоса с кнопками вкладок
- \`TabsTrigger\` — кнопка вкладки; активируется по value
- \`TabsContent\` — панель содержимого; показывается при совпадении value
        `,
      },
    },
  },
  argTypes: {
    variant: {
      description: 'Цветовая палитра активной вкладки.',
      control: 'select',
      options: ['default', 'primary', 'success', 'danger'],
      table: {
        defaultValue: { summary: 'default' },
        type: { summary: 'TabsVariant' },
      },
    },
    mode: {
      description: 'Визуальный стиль полосы вкладок.',
      control: 'select',
      options: ['solid', 'underline', 'pill'],
      table: {
        defaultValue: { summary: 'solid' },
        type: { summary: 'TabsMode' },
      },
    },
    size: {
      description: 'Размер кнопок вкладок.',
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
      table: {
        defaultValue: { summary: 'md' },
        type: { summary: 'TabsSize' },
      },
    },
    defaultValue: {
      description: 'Начальная активная вкладка в неуправляемом режиме.',
      control: 'text',
      table: {
        type: { summary: 'string' },
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof TabsRoot>

const tabItems = [
  { value: 'overview', label: 'Обзор', content: 'Содержимое вкладки "Обзор".' },
  { value: 'analytics', label: 'Аналитика', content: 'Содержимое вкладки "Аналитика".' },
  { value: 'settings', label: 'Настройки', content: 'Содержимое вкладки "Настройки".' },
]

export const Default: Story = {
  name: 'Playground',
  parameters: {
    docs: {
      description: {
        story: 'Интерактивный пример. Используй Controls внизу для изменения variant, mode и size.',
      },
    },
  },
  args: { variant: 'default', mode: 'solid', size: 'md', defaultValue: 'overview' },
  render: (args) => (
    <TabsRoot {...args} className="w-96">
      <TabsList>
        {tabItems.map((t) => (
          <TabsTrigger key={t.value} value={t.value}>
            {t.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {tabItems.map((t) => (
        <TabsContent key={t.value} value={t.value}>
          <p className="text-sm text-default-600">{t.content}</p>
        </TabsContent>
      ))}
    </TabsRoot>
  ),
}

export const AllModes: Story = {
  name: 'Modes — все стили',
  parameters: {
    docs: {
      description: {
        story:
          'Три визуальных режима: `solid` — для панелей управления, `underline` — для навигации, `pill` — для фильтров и категорий.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-8">
      {(['solid', 'underline', 'pill'] as const).map((m) => (
        <div key={m}>
          <p className="text-xs text-default-400 mb-2 uppercase tracking-wide">{m}</p>
          <TabsRoot mode={m} defaultValue="overview" className="w-96">
            <TabsList>
              {tabItems.map((t) => (
                <TabsTrigger key={t.value} value={t.value}>
                  {t.label}
                </TabsTrigger>
              ))}
            </TabsList>
            {tabItems.map((t) => (
              <TabsContent key={t.value} value={t.value}>
                <p className="text-sm text-default-600">{t.content}</p>
              </TabsContent>
            ))}
          </TabsRoot>
        </div>
      ))}
    </div>
  ),
}

export const AllVariants: Story = {
  name: 'Variants — все цвета',
  parameters: {
    docs: {
      description: {
        story:
          'Четыре цветовых варианта активной вкладки в режиме `underline`. `primary` — основная навигация, `danger` — деструктивные секции, `success` — подтверждённые разделы.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-6">
      {(['default', 'primary', 'success', 'danger'] as const).map((v) => (
        <div key={v}>
          <p className="text-xs text-default-400 mb-2">{v}</p>
          <TabsRoot variant={v} mode="underline" defaultValue="overview" className="w-80">
            <TabsList>
              {tabItems.slice(0, 3).map((t) => (
                <TabsTrigger key={t.value} value={t.value}>
                  {t.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </TabsRoot>
        </div>
      ))}
    </div>
  ),
}

export const AllSizes: Story = {
  name: 'Sizes — все размеры',
  parameters: {
    docs: {
      description: {
        story:
          'Пять размеров кнопок вкладок. `xs`/`sm` — для компактных панелей, `lg`/`xl` — для крупных навигационных блоков.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-4">
      {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((s) => (
        <TabsRoot key={s} size={s} defaultValue="overview" className="w-80">
          <TabsList>
            {tabItems.slice(0, 3).map((t) => (
              <TabsTrigger key={t.value} value={t.value}>
                {t.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </TabsRoot>
      ))}
    </div>
  ),
}
