import type { Meta, StoryObj } from '@storybook/react'

import {
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogRoot,
  AlertDialogTitle,
  AlertDialogTrigger,
} from './AlertDialog'

import { Button } from '@/components/ui/Button'

const meta: Meta<typeof AlertDialogRoot> = {
  title: 'Components/AlertDialog',
  component: AlertDialogRoot,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Модальный диалог подтверждения действия на базе Radix UI Dialog.

**Составной API:**

| компонент | описание |
|-----------|----------|
| \`AlertDialogRoot\` | корневой контейнер, управляет состоянием \`open\` |
| \`AlertDialogTrigger\` | элемент, открывающий диалог |
| \`AlertDialogContent\` | контейнер диалога (включает Overlay и Portal автоматически) |
| \`AlertDialogHeader\` | блок заголовка (Title + Description) |
| \`AlertDialogFooter\` | блок кнопок действий |
| \`AlertDialogTitle\` | заголовок диалога |
| \`AlertDialogDescription\` | описательный текст |
| \`AlertDialogAction\` | кнопка подтверждения (закрывает диалог) |
| \`AlertDialogCancel\` | кнопка отмены (закрывает диалог) |

Используй \`asChild\` на \`Trigger\`, \`Action\` и \`Cancel\` для передачи собственных кнопок.
Variant / mode / size не предусмотрены — стиль диалога фиксирован.
        `,
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof AlertDialogRoot>

// ── Default ───────────────────────────────────────────────────────────────────

export const Default: Story = {
  name: 'Default — диалог удаления',
  parameters: {
    docs: {
      description: {
        story:
          'Типичный сценарий подтверждения деструктивного действия. Кнопка триггера открывает диалог с предупреждением и двумя действиями: отмена и подтверждение.',
      },
    },
  },
  render: () => (
    <AlertDialogRoot>
      <AlertDialogTrigger asChild>
        <Button variant="danger" mode="outline">
          Удалить аккаунт
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Вы уверены?</AlertDialogTitle>
          <AlertDialogDescription>
            Это действие нельзя отменить. Аккаунт будет удалён навсегда, а все данные — уничтожены.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel asChild>
            <Button variant="default" mode="outline">
              Отмена
            </Button>
          </AlertDialogCancel>
          <AlertDialogAction asChild>
            <Button variant="danger">Удалить</Button>
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialogRoot>
  ),
}

// ── Confirm Action ────────────────────────────────────────────────────────────

export const ConfirmAction: Story = {
  name: 'Confirm — подтверждение действия',
  parameters: {
    docs: {
      description: {
        story:
          'Вариант для подтверждения важного, но не деструктивного действия — публикации, отправки, перехода в другое состояние.',
      },
    },
  },
  render: () => (
    <AlertDialogRoot>
      <AlertDialogTrigger asChild>
        <Button variant="primary">Опубликовать</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Опубликовать статью?</AlertDialogTitle>
          <AlertDialogDescription>
            После публикации статья станет доступна всем пользователям. Вы сможете редактировать её
            позднее.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel asChild>
            <Button variant="default" mode="outline">
              Отмена
            </Button>
          </AlertDialogCancel>
          <AlertDialogAction asChild>
            <Button variant="primary">Опубликовать</Button>
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialogRoot>
  ),
}
