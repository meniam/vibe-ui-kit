import type { Meta, StoryObj } from '@storybook/react'

import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from './Resizable'

const meta: Meta<typeof ResizablePanelGroup> = {
  title: 'Components/Resizable',
  component: ResizablePanelGroup,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Панели с изменяемым размером (обёртка над \`react-resizable-panels\`).

Составной API:

| компонент | описание |
|-----------|----------|
| \`ResizablePanelGroup\` | контейнер группы; управляет направлением разделения через \`orientation\` |
| \`ResizablePanel\` | отдельная панель; поддерживает \`defaultSize\`, \`minSize\`, \`maxSize\` |
| \`ResizableHandle\` | разделитель между панелями; \`withHandle\` показывает визуальную ручку-грип |

\`ResizableHandle\` автоматически поворачивается при вертикальной группе через \`data-panel-group-direction\` data-атрибут.
Поддерживает клавиатурное изменение размера (стрелки).
        `,
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof ResizablePanelGroup>

// ── Default ───────────────────────────────────────────────────────────────────

export const Default: Story = {
  name: 'Default — базовый пример',
  parameters: {
    docs: {
      description: {
        story:
          'Базовый пример двух горизонтальных панелей с видимой ручкой-грипом. Перетащи разделитель мышью или используй стрелки клавиатуры.',
      },
    },
  },
  render: () => (
    <ResizablePanelGroup
      orientation="horizontal"
      className="min-h-48 max-w-md rounded-lg border border-default-200"
    >
      <ResizablePanel defaultSize={50}>
        <div className="flex h-full items-center justify-center p-4">
          <span className="text-sm text-default-600">Левая панель</span>
        </div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={50}>
        <div className="flex h-full items-center justify-center p-4">
          <span className="text-sm text-default-600">Правая панель</span>
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  ),
}

// ── Horizontal ────────────────────────────────────────────────────────────────

export const Horizontal: Story = {
  name: 'Horizontal — горизонтальное разделение',
  parameters: {
    docs: {
      description: {
        story:
          'Горизонтальное разделение — используй для макетов «sidebar + content» или «list + detail».',
      },
    },
  },
  render: () => (
    <ResizablePanelGroup
      orientation="horizontal"
      className="min-h-48 max-w-md rounded-lg border border-default-200"
    >
      <ResizablePanel defaultSize={50}>
        <div className="flex h-full items-center justify-center p-4">
          <span className="text-sm text-default-600">Левая панель</span>
        </div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={50}>
        <div className="flex h-full items-center justify-center p-4">
          <span className="text-sm text-default-600">Правая панель</span>
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  ),
}

// ── Vertical ──────────────────────────────────────────────────────────────────

export const Vertical: Story = {
  name: 'Vertical — вертикальное разделение',
  parameters: {
    docs: {
      description: {
        story:
          'Вертикальное разделение — используй для макетов «header + content» или «editor + console». Ручка-грип автоматически поворачивается горизонтально.',
      },
    },
  },
  render: () => (
    <ResizablePanelGroup
      orientation="vertical"
      className="min-h-64 max-w-sm rounded-lg border border-default-200"
    >
      <ResizablePanel defaultSize={40}>
        <div className="flex h-full items-center justify-center p-4">
          <span className="text-sm text-default-600">Верхняя панель</span>
        </div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={60}>
        <div className="flex h-full items-center justify-center p-4">
          <span className="text-sm text-default-600">Нижняя панель</span>
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  ),
}

// ── Three Panels ──────────────────────────────────────────────────────────────

export const ThreePanels: Story = {
  name: 'Three Panels — три панели',
  parameters: {
    docs: {
      description: {
        story:
          'Три панели с \`minSize\` для боковых — пользователь не сможет полностью скрыть навигацию или детали. Типичный макет IDE: навигация / редактор / детали.',
      },
    },
  },
  render: () => (
    <ResizablePanelGroup
      orientation="horizontal"
      className="min-h-48 max-w-xl rounded-lg border border-default-200"
    >
      <ResizablePanel defaultSize={25} minSize={15}>
        <div className="flex h-full items-center justify-center p-4">
          <span className="text-sm text-default-600">Навигация</span>
        </div>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel defaultSize={50}>
        <div className="flex h-full items-center justify-center p-4">
          <span className="text-sm text-default-600">Контент</span>
        </div>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel defaultSize={25} minSize={15}>
        <div className="flex h-full items-center justify-center p-4">
          <span className="text-sm text-default-600">Детали</span>
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  ),
}
