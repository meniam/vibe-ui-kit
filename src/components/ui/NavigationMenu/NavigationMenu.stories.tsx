import type { Meta, StoryObj } from '@storybook/react'

import {
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuRoot,
  NavigationMenuTrigger,
} from './NavigationMenu'

const meta: Meta<typeof NavigationMenuRoot> = {
  title: 'Components/NavigationMenu',
  component: NavigationMenuRoot,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="flex justify-center p-8 min-h-48">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component: `
Горизонтальное навигационное меню с выпадающими панелями (на основе Radix UI NavigationMenu). Поддерживает анимацию появления контента и встроенный Viewport.

**Составной API:**

| компонент | описание |
|-----------|----------|
| \`NavigationMenuRoot\` | корневой контейнер; автоматически включает Viewport |
| \`NavigationMenuList\` | \`<ul>\` со списком пунктов меню |
| \`NavigationMenuItem\` | \`<li>\` — один пункт (прямой ре-экспорт Radix) |
| \`NavigationMenuTrigger\` | кнопка с иконкой шеврона; открывает Content |
| \`NavigationMenuContent\` | содержимое выпадающей панели |
| \`NavigationMenuLink\` | стилизованная ссылка внутри Content |
| \`NavigationMenuViewport\` | плавающий контейнер для Content (встроен в Root) |
| \`NavigationMenuIndicator\` | стрелка-индикатор активного пункта |

Используй \`NavigationMenuTrigger\` + \`NavigationMenuContent\` для пунктов с выпадающей панелью, и \`NavigationMenuLink\` — для прямых ссылок.
        `,
      },
    },
  },
  argTypes: {
    className: {
      description: 'Дополнительные CSS-классы для корневого контейнера.',
      control: 'text',
    },
  },
}

export default meta
type Story = StoryObj<typeof NavigationMenuRoot>

// ── Default ───────────────────────────────────────────────────────────────────

export const Default: Story = {
  name: 'Default — простые ссылки',
  parameters: {
    docs: {
      description: {
        story:
          'Базовая навигация без выпадающих панелей. `NavigationMenuLink` рендерит стилизованную ссылку с hover-эффектом.',
      },
    },
  },
  render: () => (
    <NavigationMenuRoot>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuLink href="/">Главная</NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="/about">О нас</NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="/contact">Контакты</NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenuRoot>
  ),
}

// ── Simple (duplicate kept for backward compat) ───────────────────────────────

export const Simple: Story = {
  name: 'Simple — горизонтальные ссылки',
  parameters: {
    docs: {
      description: {
        story:
          'Минималистичная горизонтальная навигация. Подходит для шапки сайта с небольшим числом разделов.',
      },
    },
  },
  render: () => (
    <NavigationMenuRoot>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuLink href="/">Главная</NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="/about">О нас</NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="/contact">Контакты</NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenuRoot>
  ),
}

// ── Dropdown ──────────────────────────────────────────────────────────────────

export const WithDropdown: Story = {
  name: 'Dropdown — выпадающая панель',
  parameters: {
    docs: {
      description: {
        story:
          '`NavigationMenuTrigger` + `NavigationMenuContent` создают мегаменю с произвольным контентом. Панель анимируется через Viewport и появляется под строкой меню.',
      },
    },
  },
  render: () => (
    <NavigationMenuRoot>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Продукты</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[300px] gap-1 p-2">
              <li>
                <NavigationMenuLink href="/products/analytics">
                  <div className="font-medium text-sm">Аналитика</div>
                  <p className="text-xs text-default-500 mt-0.5">
                    Данные и статистика в реальном времени
                  </p>
                </NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink href="/products/reports">
                  <div className="font-medium text-sm">Отчёты</div>
                  <p className="text-xs text-default-500 mt-0.5">Экспорт и визуализация данных</p>
                </NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink href="/products/api">
                  <div className="font-medium text-sm">API</div>
                  <p className="text-xs text-default-500 mt-0.5">Интеграция с внешними сервисами</p>
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="/pricing">Цены</NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="/docs">Документация</NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenuRoot>
  ),
}
