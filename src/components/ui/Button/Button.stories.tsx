import type { Meta, StoryObj } from '@storybook/react'

import { Button } from './Button'

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Полиморфная кнопка/ссылка. При наличии \`href\` рендерится как \`<a>\`, иначе \`<button type="button">\`.

**variant** определяет цветовую палитру, **mode** — визуальный стиль. Все комбинации variant × mode поддержаны через compound variants.

| mode | описание |
|------|----------|
| \`solid\` | залитый фон — основной CTA |
| \`outline\` | рамка без фона — второстепенные действия |
| \`ghost\` | без рамки, цвет появляется при hover |
| \`link\` | текст + underline при hover |
| \`close\` | круглая кнопка-крест |
| \`utility\` | квадратная кнопка-иконка, \`children\` = иконка |

**loading** показывает Spinner и блокирует клик. **hoverVariant** меняет цвет только при hover (работает с \`solid\` и \`outline\`).
        `,
      },
    },
  },
  argTypes: {
    variant: {
      description: 'Цветовая палитра кнопки.',
      control: 'select',
      options: [
        'default',
        'primary',
        'secondary',
        'success',
        'warning',
        'danger',
        'info',
        'light',
        'dark',
        'muted',
      ],
      table: {
        defaultValue: { summary: 'primary' },
        type: { summary: 'ButtonVariant' },
      },
    },
    mode: {
      description: 'Визуальный стиль кнопки.',
      control: 'select',
      options: ['solid', 'outline', 'ghost', 'link', 'close', 'utility'],
      table: {
        defaultValue: { summary: 'solid' },
        type: { summary: 'ButtonMode' },
      },
    },
    size: {
      description: 'Размер кнопки.',
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
      table: {
        defaultValue: { summary: 'md' },
        type: { summary: 'ButtonSize' },
      },
    },
    hoverVariant: {
      description:
        'Переопределяет цветовую палитру только при hover. Работает с `solid` и `outline`.',
      control: 'select',
      options: [
        undefined,
        'default',
        'primary',
        'secondary',
        'success',
        'warning',
        'danger',
        'info',
        'light',
        'dark',
        'muted',
      ],
      table: {
        defaultValue: { summary: 'undefined' },
        type: { summary: 'ButtonVariant' },
      },
    },
    loading: {
      description: 'Показывает Spinner вместо startIcon, блокирует клик, cursor-wait.',
      control: 'boolean',
      table: {
        defaultValue: { summary: 'false' },
      },
    },
    startIcon: {
      description:
        'Иконка перед текстом. Авто-размер через `[data-icon]`. В `utility` mode не используется — передавай иконку как `children`.',
      control: false,
    },
    endIcon: {
      description: 'Иконка после текста. Скрывается при `loading`.',
      control: false,
    },
    href: {
      description: 'При наличии кнопка рендерится как `<a href>`. Принимает все атрибуты `<a>`.',
      control: 'text',
      table: {
        type: { summary: 'string' },
      },
    },
    tooltip: {
      description:
        'Текст тултипа. Записывается в `data-tooltip-text-value` для внешнего tooltip-провайдера.',
      control: 'text',
    },
    tooltipArrow: {
      description: 'Показать стрелку тултипа.',
      control: 'boolean',
      table: { defaultValue: { summary: 'false' } },
    },
    disabled: {
      description: 'Отключает кнопку. Для `<a>` устанавливает `aria-disabled="true"`.',
      control: 'boolean',
    },
    children: {
      description: 'Содержимое кнопки. В `utility` mode — иконка, обёрнутая в `<span data-icon>`.',
      control: 'text',
    },
    className: {
      description: 'Дополнительные CSS-классы, мерджатся с variant-классами.',
      control: 'text',
    },
  },
}

export default meta
type Story = StoryObj<typeof Button>

// ── Интерактивный playground ──────────────────────────────────────────────────

export const Playground: Story = {
  name: 'Playground',
  parameters: {
    docs: {
      description: {
        story: 'Интерактивный пример. Используй Controls внизу для изменения пропсов.',
      },
    },
  },
  args: {
    children: 'Button',
    variant: 'primary',
    mode: 'solid',
    size: 'md',
  },
}

// ── Variant ───────────────────────────────────────────────────────────────────

export const AllVariants: Story = {
  name: 'Variants — все цвета',
  parameters: {
    docs: {
      description: {
        story:
          'Десять цветовых палитр в режиме `solid`. `primary` — основной CTA, `danger` — деструктивные действия, `muted` — неактивные/вспомогательные.',
      },
    },
  },
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Button variant="default">Default</Button>
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="success">Success</Button>
      <Button variant="warning">Warning</Button>
      <Button variant="danger">Danger</Button>
      <Button variant="info">Info</Button>
      <Button variant="light">Light</Button>
      <Button variant="dark">Dark</Button>
      <Button variant="muted">Muted</Button>
    </div>
  ),
}

// ── Mode ──────────────────────────────────────────────────────────────────────

export const AllModes: Story = {
  name: 'Modes — все стили',
  parameters: {
    docs: {
      description: {
        story:
          'Шесть визуальных режимов на `primary` варианте. `solid` и `outline` — для явных действий, `ghost` и `link` — для второстепенных, `close` — системная кнопка-крест, `utility` — иконка без текста.',
      },
    },
  },
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Button variant="primary" mode="solid">
        Solid
      </Button>
      <Button variant="primary" mode="outline">
        Outline
      </Button>
      <Button variant="primary" mode="ghost">
        Ghost
      </Button>
      <Button variant="primary" mode="link">
        Link
      </Button>
      <Button mode="close">✕</Button>
      <Button mode="utility">⚙</Button>
    </div>
  ),
}

// ── Size ──────────────────────────────────────────────────────────────────────

export const AllSizes: Story = {
  name: 'Sizes — все размеры',
  parameters: {
    docs: {
      description: {
        story:
          'Пять размеров: высота от `h-8` (xs) до `h-12` (xl). Размер иконок масштабируется автоматически.',
      },
    },
  },
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Button size="xs">XSmall</Button>
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
      <Button size="xl">XLarge</Button>
    </div>
  ),
}

// ── Outline ───────────────────────────────────────────────────────────────────

export const OutlineVariants: Story = {
  name: 'Outline — все варианты',
  parameters: {
    docs: {
      description: {
        story:
          'Все цветовые палитры в режиме `outline`. Используй для второстепенных действий рядом с `solid` CTA.',
      },
    },
  },
  render: () => (
    <div className="flex flex-wrap gap-2">
      {(
        [
          'default',
          'primary',
          'secondary',
          'success',
          'warning',
          'danger',
          'info',
          'light',
          'dark',
          'muted',
        ] as const
      ).map((v) => (
        <Button key={v} variant={v} mode="outline">
          {v.charAt(0).toUpperCase() + v.slice(1)}
        </Button>
      ))}
    </div>
  ),
}

// ── Ghost ─────────────────────────────────────────────────────────────────────

export const GhostVariants: Story = {
  name: 'Ghost — все варианты',
  parameters: {
    docs: {
      description: {
        story:
          'Ghost-кнопки: прозрачны по умолчанию, цвет появляется только при hover. Хорошо подходят для тулбаров и контекстных действий.',
      },
    },
  },
  render: () => (
    <div className="flex flex-wrap gap-2">
      {(
        [
          'default',
          'primary',
          'secondary',
          'success',
          'warning',
          'danger',
          'info',
          'light',
          'dark',
          'muted',
        ] as const
      ).map((v) => (
        <Button key={v} variant={v} mode="ghost">
          {v.charAt(0).toUpperCase() + v.slice(1)}
        </Button>
      ))}
    </div>
  ),
}

// ── States ────────────────────────────────────────────────────────────────────

export const Loading: Story = {
  name: 'State — loading',
  parameters: {
    docs: {
      description: {
        story:
          '`loading={true}` показывает Spinner, устанавливает `cursor-wait` и блокирует клик. startIcon скрывается.',
      },
    },
  },
  args: {
    children: 'Сохранение...',
    loading: true,
  },
}

export const Disabled: Story = {
  name: 'State — disabled',
  parameters: {
    docs: {
      description: {
        story:
          '`disabled` снижает opacity до 50% и блокирует взаимодействие. Для `<a>` проставляется `aria-disabled="true"`.',
      },
    },
  },
  args: {
    children: 'Недоступно',
    disabled: true,
  },
}

// ── Icons ─────────────────────────────────────────────────────────────────────

export const WithIcons: Story = {
  name: 'Icons — startIcon / endIcon',
  parameters: {
    docs: {
      description: {
        story:
          'Иконки авто-масштабируются через `[data-icon]`. `startIcon` скрывается при `loading`. `endIcon` — для индикаторов направления.',
      },
    },
  },
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Button variant="success" startIcon={<span>＋</span>}>
        Добавить
      </Button>
      <Button variant="danger" mode="outline" startIcon={<span>🗑</span>}>
        Удалить
      </Button>
      <Button variant="default" mode="outline" endIcon={<span>→</span>}>
        Далее
      </Button>
      <Button variant="default" mode="outline" startIcon={<span>⚙</span>} endIcon={<span>▾</span>}>
        Настройки
      </Button>
    </div>
  ),
}

// ── Utility ───────────────────────────────────────────────────────────────────

export const UtilityMode: Story = {
  name: 'Utility — иконка-кнопка',
  parameters: {
    docs: {
      description: {
        story:
          '`mode="utility"` — квадратная кнопка для иконки. Передавай иконку как `children`, а не `startIcon`. Размер иконки масштабируется по `size`.',
      },
    },
  },
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Button mode="utility" variant="default" size="xs">
        ⚙
      </Button>
      <Button mode="utility" variant="primary" size="sm">
        ✎
      </Button>
      <Button mode="utility" variant="danger" size="md">
        🗑
      </Button>
      <Button mode="utility" variant="success" size="lg">
        ✓
      </Button>
      <Button mode="utility" variant="warning" size="xl">
        ⚠
      </Button>
    </div>
  ),
}

// ── hoverVariant ──────────────────────────────────────────────────────────────

export const WithHoverVariant: Story = {
  name: 'hoverVariant — смена цвета при hover',
  parameters: {
    docs: {
      description: {
        story:
          '`hoverVariant` меняет цветовую палитру только при hover. Используй для деструктивных действий в таблицах — нейтральный вид по умолчанию, красный при наведении.',
      },
    },
  },
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Button mode="ghost" variant="default" hoverVariant="danger">
        Удалить (hover)
      </Button>
      <Button mode="outline" variant="default" hoverVariant="primary">
        Подтвердить (hover)
      </Button>
      <Button mode="solid" variant="secondary" hoverVariant="success">
        Сохранить (hover)
      </Button>
    </div>
  ),
}

// ── As link ───────────────────────────────────────────────────────────────────

export const AsLink: Story = {
  name: 'Polymorphic — рендер как <a>',
  parameters: {
    docs: {
      description: {
        story:
          'При наличии `href` компонент рендерится как `<a>` и принимает все атрибуты якоря (`target`, `rel`, и т.д.). Семантика и стиль сохраняются.',
      },
    },
  },
  args: {
    children: 'Открыть страницу',
    href: 'https://example.com',
    target: '_blank',
    variant: 'primary',
    mode: 'outline',
  },
}
