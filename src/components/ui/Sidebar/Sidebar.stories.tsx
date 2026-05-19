import type { Meta, StoryObj } from '@storybook/react'

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from './Sidebar'

const HomeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
    <path
      fillRule="evenodd"
      d="M9.293 2.293a1 1 0 011.414 0l7 7A1 1 0 0117 11h-1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-3a1 1 0 00-1-1H9a1 1 0 00-1 1v3a1 1 0 01-1 1H5a1 1 0 01-1-1v-6H3a1 1 0 01-.707-1.707l7-7z"
      clipRule="evenodd"
    />
  </svg>
)

const ChartIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
    <path d="M12 9a1 1 0 01-1-1V3c0-.552.45-1.007.997-.93a7.004 7.004 0 015.933 5.933c.077.547-.378.997-.93.997h-5z" />
    <path d="M8.003 4.07C8.55 3.994 9 4.449 9 5v5a1 1 0 001 1h5c.552 0 1.007.45.93.997A7.001 7.001 0 012 11a7.002 7.002 0 016.003-6.93z" />
  </svg>
)

const meta: Meta<typeof Sidebar> = {
  title: 'Components/Sidebar',
  component: Sidebar,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Вертикальная навигационная панель с поддержкой двух тем и четырёх ширин.

\`variant\` передаётся через React Context и автоматически применяется ко всем дочерним частям (Header, Footer, GroupLabel, MenuButton).

Составной API:

| компонент | описание |
|-----------|----------|
| \`Sidebar\` | корневой \`<aside>\`; задаёт \`variant\` и \`width\` |
| \`SidebarHeader\` | верхняя секция с нижней границей |
| \`SidebarContent\` | прокручиваемая средняя часть (flex-1) |
| \`SidebarFooter\` | нижняя секция с верхней границей |
| \`SidebarGroup\` | группа пунктов меню с отступами |
| \`SidebarGroupLabel\` | подпись группы (uppercase, мелкий текст) |
| \`SidebarMenu\` | список \`<ul>\` |
| \`SidebarMenuItem\` | элемент списка \`<li>\` |
| \`SidebarMenuButton\` | кнопка пункта; \`isActive=true\` подсвечивает активный элемент |

Иконки передаются в \`SidebarMenuButton\` через \`<span data-icon="true">\` — авто-масштабирование до 16×16.
        `,
      },
    },
  },
  argTypes: {
    variant: {
      description:
        'Тема сайдбара: светлая или тёмная. Передаётся через Context всем дочерним частям.',
      control: 'select',
      options: ['default', 'dark'],
      table: {
        defaultValue: { summary: 'default' },
        type: { summary: 'SidebarVariant' },
      },
    },
    width: {
      description: 'Ширина сайдбара.',
      control: 'select',
      options: ['sm', 'md', 'lg', 'xl'],
      table: {
        defaultValue: { summary: 'md' },
        type: { summary: 'SidebarWidth' },
      },
    },
    className: {
      description: 'Дополнительные CSS-классы для корневого \`<aside>\`.',
      control: 'text',
    },
  },
  decorators: [
    (Story) => (
      <div className="flex h-64 border border-default-200 rounded-md overflow-hidden">
        <Story />
        <div className="flex-1 p-4 text-sm text-default-500">Содержимое страницы</div>
      </div>
    ),
  ],
}

export default meta
type Story = StoryObj<typeof Sidebar>

// ── Default ───────────────────────────────────────────────────────────────────

export const Default: Story = {
  name: 'Playground',
  parameters: {
    docs: {
      description: {
        story:
          'Интерактивный пример. Используй Controls для переключения \`variant\` и \`width\`. Активный пункт подсвечивается через \`isActive\`.',
      },
    },
  },
  args: { variant: 'default', width: 'md' },
  render: (args) => (
    <Sidebar {...args}>
      <SidebarHeader>
        <span className="font-semibold text-sm">Моё приложение</span>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton isActive>
                <span data-icon="true">
                  <HomeIcon />
                </span>
                Главная
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton>
                <span data-icon="true">
                  <ChartIcon />
                </span>
                Аналитика
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  ),
}

// ── With Groups ───────────────────────────────────────────────────────────────

export const WithGroups: Story = {
  name: 'С группами — SidebarGroupLabel',
  parameters: {
    docs: {
      description: {
        story:
          'Пункты меню разбитые на именованные группы — стандартный паттерн для dashboard-навигации. Группы разделяются \`SidebarGroupLabel\` с текстом в uppercase.',
      },
    },
  },
  render: () => (
    <Sidebar>
      <SidebarHeader>
        <span className="font-semibold text-sm">Dashboard</span>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Основное</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton isActive>Главная</SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton>Аналитика</SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>Настройки</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton>Профиль</SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton>Безопасность</SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenuButton>Выйти</SidebarMenuButton>
      </SidebarFooter>
    </Sidebar>
  ),
}

// ── Dark ──────────────────────────────────────────────────────────────────────

export const Dark: Story = {
  name: 'Dark — тёмная тема',
  parameters: {
    docs: {
      description: {
        story:
          '\`variant="dark"\` переключает сайдбар на тёмный фон (\`bg-default-900\`). Все дочерние части автоматически адаптируют цвета через Context — нет нужды переопределять каждый компонент.',
      },
    },
  },
  render: () => (
    <Sidebar variant="dark">
      <SidebarHeader>
        <span className="font-semibold text-sm text-white">Admin</span>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Навигация</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton isActive>
                <span data-icon="true">
                  <HomeIcon />
                </span>
                Главная
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton>
                <span data-icon="true">
                  <ChartIcon />
                </span>
                Статистика
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  ),
}
