import {
  ArchiveBoxArrowDownIcon,
  ArchiveBoxIcon,
  ArrowDownOnSquareIcon,
  ArrowDownTrayIcon,
  ArrowLeftIcon,
  ArrowPathIcon,
  ArrowRightIcon,
  ArrowTopRightOnSquareIcon,
  ArrowUpTrayIcon,
  BeakerIcon,
  CheckCircleIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  ClipboardDocumentIcon,
  ClockIcon,
  CodeBracketIcon,
  Cog6ToothIcon,
  DocumentDuplicateIcon,
  DocumentTextIcon,
  EllipsisHorizontalIcon,
  ExclamationTriangleIcon,
  EyeIcon,
  EyeSlashIcon,
  FunnelIcon,
  GlobeAltIcon,
  HomeIcon,
  InformationCircleIcon,
  MagnifyingGlassIcon,
  MapPinIcon,
  NoSymbolIcon,
  PaperAirplaneIcon,
  PencilSquareIcon,
  PlusIcon,
  PrinterIcon,
  ShareIcon,
  TrashIcon,
  UserPlusIcon,
  XCircleIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline'
import type { Meta, StoryObj } from '@storybook/react'
import * as React from 'react'

import { Button } from './Button'

const meta: Meta = {
  title: 'Components/Button/Demo',
  parameters: { layout: 'padded' },
}

export default meta
type Story = StoryObj

// ── Helpers ───────────────────────────────────────────────────────────────────

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-12">
      <h2 className="mb-6 text-2xl font-semibold text-default-800">{title}</h2>
      {children}
    </section>
  )
}

function Sub({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="mb-3 text-lg font-semibold text-default-700">{title}</h3>
      <div className="flex flex-wrap gap-4">{children}</div>
    </div>
  )
}

// ── Stories ───────────────────────────────────────────────────────────────────

export const PresetButtons: Story = {
  name: 'Preset buttons',
  render: () => (
    <Section title="Кнопки из папки Button">
      <div className="flex flex-wrap gap-4">
        <Button variant="success" mode="solid" startIcon={<PlusIcon />}>
          Добавить
        </Button>
        <Button variant="success" mode="solid" startIcon={<PlusIcon />} />
        <Button variant="warning" mode="solid" startIcon={<PencilSquareIcon />}>
          Изменить
        </Button>
        <Button variant="success" mode="solid" startIcon={<CheckIcon />}>
          Сохранить
        </Button>
        <Button variant="default" mode="outline" startIcon={<EyeIcon />}>
          Просмотр
        </Button>
        <Button variant="default" mode="outline" startIcon={<EyeIcon />}>
          Предпросмотр
        </Button>
        <Button variant="default" mode="outline" startIcon={<ClipboardDocumentIcon />}>
          Копировать
        </Button>
        <Button variant="default" mode="outline" startIcon={<DocumentDuplicateIcon />}>
          Вставить
        </Button>
        <Button variant="success" mode="solid" startIcon={<CheckCircleIcon />}>
          Активировать
        </Button>
        <Button variant="warning" mode="solid" startIcon={<XCircleIcon />}>
          Деактивировать
        </Button>
        <Button variant="default" mode="outline" startIcon={<XMarkIcon />}>
          Отменить
        </Button>
        <Button variant="default" mode="outline" startIcon={<XMarkIcon />}>
          Закрыть
        </Button>
        <Button variant="danger" mode="outline" startIcon={<TrashIcon />}>
          Удалить
        </Button>
        <Button variant="primary" mode="solid" startIcon={<CodeBracketIcon />}>
          Код
        </Button>
        <Button variant="primary" mode="solid" startIcon={<BeakerIcon />}>
          Пример
        </Button>
      </div>
    </Section>
  ),
}

export const DefaultOutlineButtons: Story = {
  name: 'Default outline buttons',
  render: () => (
    <Section title="Кнопки default outline">
      <div className="flex flex-wrap gap-4">
        <Button variant="default" mode="outline" startIcon={<Cog6ToothIcon />}>
          Настройки
        </Button>
        <Button variant="default" mode="outline" startIcon={<ArrowUpTrayIcon />}>
          Загрузить
        </Button>
        <Button variant="default" mode="outline" startIcon={<ArrowDownTrayIcon />}>
          Скачать
        </Button>
        <Button variant="default" mode="outline" startIcon={<ArrowDownTrayIcon />}>
          Экспорт
        </Button>
        <Button variant="default" mode="outline" startIcon={<ArrowUpTrayIcon />}>
          Импорт
        </Button>
        <Button variant="default" mode="outline" startIcon={<PrinterIcon />}>
          Печать
        </Button>
        <Button variant="default" mode="outline" startIcon={<ArrowLeftIcon />}>
          Назад
        </Button>
        <Button variant="default" mode="outline" startIcon={<ArrowRightIcon />}>
          Вперёд
        </Button>
        <Button variant="default" mode="outline" startIcon={<EyeSlashIcon />}>
          Скрыть
        </Button>
        <Button variant="default" mode="outline" startIcon={<EyeIcon />}>
          Показать
        </Button>
        <Button variant="default" mode="outline" startIcon={<GlobeAltIcon />}>
          Опубликовать
        </Button>
        <Button variant="default" mode="outline" startIcon={<ArrowPathIcon />}>
          Обновить
        </Button>
        <Button variant="default" mode="outline" startIcon={<DocumentDuplicateIcon />}>
          Дублировать
        </Button>
        <Button variant="default" mode="outline" startIcon={<ArchiveBoxIcon />}>
          Архивировать
        </Button>
        <Button variant="default" mode="outline" startIcon={<ArchiveBoxArrowDownIcon />}>
          Восстановить
        </Button>
        <Button variant="default" mode="outline" startIcon={<ArrowDownTrayIcon />}>
          Бекап
        </Button>
        <Button variant="default" mode="outline" startIcon={<MapPinIcon />}>
          Закрепить
        </Button>
        <Button variant="default" mode="outline" startIcon={<NoSymbolIcon />}>
          Открепить
        </Button>
        <Button variant="default" mode="outline" startIcon={<ClockIcon />}>
          История
        </Button>
        <Button variant="default" mode="outline" startIcon={<DocumentTextIcon />}>
          Логи
        </Button>
        <Button variant="default" mode="outline" startIcon={<ShareIcon />}>
          Поделиться
        </Button>
        <Button variant="default" mode="outline" startIcon={<UserPlusIcon />}>
          Подписаться
        </Button>
        <Button variant="default" mode="outline" startIcon={<PaperAirplaneIcon />}>
          Отправить
        </Button>
      </div>
    </Section>
  ),
}

export const Variants: Story = {
  name: 'Variants (solid)',
  render: () => (
    <Section title="Варианты (variant)">
      <div className="flex flex-wrap gap-4">
        <Button variant="default">Default</Button>
        <Button variant="light">Light</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="muted">Muted</Button>
        <Button variant="dark">Dark</Button>
        <Button variant="primary">Primary</Button>
        <Button variant="success">Success</Button>
        <Button variant="warning">Warning</Button>
        <Button variant="danger">Danger</Button>
        <Button variant="info">Info</Button>
      </div>
    </Section>
  ),
}

export const Modes: Story = {
  name: 'Modes',
  render: () => (
    <Section title="Режимы (mode)">
      <div className="flex flex-wrap gap-4">
        <Button variant="primary" mode="solid">
          Solid
        </Button>
        <Button variant="secondary" mode="ghost">
          Ghost
        </Button>
        <Button variant="primary" mode="link">
          Link
        </Button>
        <Button mode="close" startIcon={<XMarkIcon />} />
      </div>
    </Section>
  ),
}

export const UtilityMode: Story = {
  name: 'Utility mode',
  render: () => (
    <Section title='Utility кнопки (mode="utility")'>
      <div className="space-y-6">
        <Sub title="Варианты">
          <Button
            mode="utility"
            variant="default"
            startIcon={<PencilSquareIcon />}
            tooltip="Редактировать"
          />
          <Button mode="utility" variant="primary" startIcon={<EyeIcon />} tooltip="Просмотр" />
          <Button
            mode="utility"
            variant="secondary"
            startIcon={<DocumentDuplicateIcon />}
            tooltip="Копировать"
          />
          <Button
            mode="utility"
            variant="success"
            startIcon={<CheckIcon />}
            tooltip="Подтвердить"
          />
          <Button
            mode="utility"
            variant="warning"
            startIcon={<ExclamationTriangleIcon />}
            tooltip="Предупреждение"
          />
          <Button mode="utility" variant="danger" startIcon={<TrashIcon />} tooltip="Удалить" />
          <Button
            mode="utility"
            variant="info"
            startIcon={<InformationCircleIcon />}
            tooltip="Информация"
          />
          <Button
            mode="utility"
            variant="muted"
            startIcon={<EllipsisHorizontalIcon />}
            tooltip="Ещё"
          />
        </Sub>
        <Sub title="Размеры">
          <Button
            mode="utility"
            variant="danger"
            size="xs"
            startIcon={<TrashIcon />}
            tooltip="XS"
          />
          <Button
            mode="utility"
            variant="danger"
            size="sm"
            startIcon={<TrashIcon />}
            tooltip="SM"
          />
          <Button
            mode="utility"
            variant="danger"
            size="md"
            startIcon={<TrashIcon />}
            tooltip="MD"
          />
          <Button
            mode="utility"
            variant="danger"
            size="lg"
            startIcon={<TrashIcon />}
            tooltip="LG"
          />
          <Button
            mode="utility"
            variant="danger"
            size="xl"
            startIcon={<TrashIcon />}
            tooltip="XL"
          />
        </Sub>
        <Sub title="Без tooltip">
          <Button mode="utility" variant="default" startIcon={<PencilSquareIcon />} />
          <Button mode="utility" variant="danger" startIcon={<TrashIcon />} />
        </Sub>
      </div>
    </Section>
  ),
}

export const GhostVariants: Story = {
  name: 'Ghost variants',
  render: () => (
    <Section title='Ghost (mode="ghost") с вариантами'>
      <div className="flex flex-wrap gap-4">
        {(
          [
            'default',
            'light',
            'secondary',
            'muted',
            'dark',
            'primary',
            'success',
            'warning',
            'danger',
            'info',
          ] as const
        ).map((v) => (
          <Button key={v} variant={v} mode="ghost">
            {v.charAt(0).toUpperCase() + v.slice(1)}
          </Button>
        ))}
      </div>
    </Section>
  ),
}

export const OutlineVariants: Story = {
  name: 'Outline variants',
  render: () => (
    <Section title='Outline (mode="outline")'>
      <div className="flex flex-wrap gap-4">
        {(
          [
            'default',
            'light',
            'secondary',
            'muted',
            'dark',
            'primary',
            'success',
            'warning',
            'danger',
            'info',
          ] as const
        ).map((v) => (
          <Button key={v} variant={v} mode="outline">
            {v.charAt(0).toUpperCase() + v.slice(1)}
          </Button>
        ))}
      </div>
    </Section>
  ),
}

export const Sizes: Story = {
  name: 'Sizes',
  render: () => (
    <Section title="Размеры">
      <div className="flex flex-wrap items-center gap-4">
        <Button variant="primary" size="xs">
          Очень маленькая
        </Button>
        <Button variant="primary" size="sm">
          Маленькая
        </Button>
        <Button variant="primary" size="md">
          Средняя
        </Button>
        <Button variant="primary" size="lg">
          Большая
        </Button>
        <Button variant="primary" size="xl">
          Очень большая
        </Button>
      </div>
    </Section>
  ),
}

export const States: Story = {
  name: 'States',
  render: () => (
    <Section title="Состояния">
      <div className="flex flex-wrap gap-4">
        <Button variant="primary">Обычная</Button>
        <Button variant="primary" loading>
          Загрузка
        </Button>
        <Button variant="primary" disabled>
          Отключена
        </Button>
      </div>
    </Section>
  ),
}

export const IconLeft: Story = {
  name: 'Icon left',
  render: () => (
    <Section title="С иконками слева">
      <div className="flex flex-wrap gap-4">
        <Button variant="primary" startIcon={<HomeIcon />}>
          Домой
        </Button>
        <Button variant="success" startIcon={<ArrowDownOnSquareIcon />}>
          Сохранить
        </Button>
        <Button variant="danger" startIcon={<TrashIcon />}>
          Удалить
        </Button>
        <Button variant="warning" startIcon={<PencilSquareIcon />}>
          Редактировать
        </Button>
        <Button variant="info" startIcon={<MagnifyingGlassIcon />}>
          Поиск
        </Button>
      </div>
    </Section>
  ),
}

export const IconRight: Story = {
  name: 'Icon right',
  render: () => (
    <Section title="С иконками справа">
      <div className="flex flex-wrap gap-4">
        <Button variant="default" mode="outline" endIcon={<ArrowRightIcon />}>
          Далее
        </Button>
        <Button variant="success" endIcon={<ArrowTopRightOnSquareIcon />}>
          Открыть
        </Button>
        <Button variant="default" mode="outline" endIcon={<ArrowDownTrayIcon />}>
          Скачать
        </Button>
        <Button variant="default" mode="outline" endIcon={<Cog6ToothIcon />}>
          Настройки
        </Button>
      </div>
    </Section>
  ),
}

export const BothIcons: Story = {
  name: 'Both icons',
  render: () => (
    <Section title="С обеими иконками">
      <div className="flex flex-wrap gap-4">
        <Button
          variant="default"
          mode="outline"
          startIcon={<Cog6ToothIcon />}
          endIcon={<ChevronRightIcon />}
        >
          Настройки
        </Button>
        <Button
          variant="default"
          mode="outline"
          startIcon={<ArrowDownTrayIcon />}
          endIcon={<ArrowTopRightOnSquareIcon />}
        >
          Экспорт
        </Button>
        <Button
          variant="info"
          mode="outline"
          startIcon={<FunnelIcon />}
          endIcon={<ChevronDownIcon />}
        >
          Фильтр
        </Button>
      </div>
    </Section>
  ),
}

export const IconOnly: Story = {
  name: 'Icon only (no text)',
  render: () => (
    <Section title="Только иконки">
      <div className="flex flex-wrap gap-4">
        <Button variant="success" mode="solid" startIcon={<PlusIcon />} />
        <Button variant="success" mode="solid" startIcon={<CheckIcon />} />
        <Button variant="danger" mode="outline" startIcon={<TrashIcon />} />
        <Button variant="warning" mode="solid" startIcon={<PencilSquareIcon />} />
        <Button variant="default" mode="outline" startIcon={<EyeIcon />} />
      </div>
    </Section>
  ),
}

export const CrudGroups: Story = {
  name: 'CRUD groups',
  render: () => (
    <Section title="CRUD операции">
      <div className="space-y-6">
        <Sub title="Основные действия">
          <Button variant="success" mode="solid" startIcon={<PlusIcon />}>
            Добавить
          </Button>
          <Button variant="default" mode="outline" startIcon={<EyeIcon />}>
            Просмотр
          </Button>
          <Button variant="warning" mode="solid" startIcon={<PencilSquareIcon />}>
            Изменить
          </Button>
          <Button variant="danger" mode="outline" startIcon={<TrashIcon />}>
            Удалить
          </Button>
        </Sub>
        <Sub title="Дополнительные действия">
          <Button variant="default" mode="outline" startIcon={<ClipboardDocumentIcon />}>
            Копировать
          </Button>
          <Button variant="default" mode="outline" startIcon={<DocumentDuplicateIcon />}>
            Дублировать
          </Button>
          <Button variant="default" mode="outline" startIcon={<ArrowDownTrayIcon />}>
            Экспорт
          </Button>
          <Button variant="default" mode="outline" startIcon={<ArrowUpTrayIcon />}>
            Импорт
          </Button>
          <Button variant="default" mode="outline" startIcon={<ArchiveBoxIcon />}>
            Архивировать
          </Button>
          <Button variant="default" mode="outline" startIcon={<ArchiveBoxArrowDownIcon />}>
            Восстановить
          </Button>
        </Sub>
        <Sub title="Управление состоянием">
          <Button variant="success" mode="solid" startIcon={<CheckCircleIcon />}>
            Активировать
          </Button>
          <Button variant="warning" mode="solid" startIcon={<XCircleIcon />}>
            Деактивировать
          </Button>
          <Button variant="default" mode="outline" startIcon={<GlobeAltIcon />}>
            Опубликовать
          </Button>
          <Button variant="default" mode="outline" startIcon={<EyeSlashIcon />}>
            Скрыть
          </Button>
          <Button variant="default" mode="outline" startIcon={<EyeIcon />}>
            Показать
          </Button>
          <Button variant="default" mode="outline" startIcon={<MapPinIcon />}>
            Закрепить
          </Button>
          <Button variant="default" mode="outline" startIcon={<NoSymbolIcon />}>
            Открепить
          </Button>
        </Sub>
        <Sub title="Работа с данными">
          <Button variant="success" mode="solid" startIcon={<CheckIcon />}>
            Сохранить
          </Button>
          <Button variant="default" mode="outline" startIcon={<XMarkIcon />}>
            Отменить
          </Button>
          <Button variant="default" mode="outline" startIcon={<EyeIcon />}>
            Предпросмотр
          </Button>
          <Button variant="default" mode="outline" startIcon={<ClockIcon />}>
            История
          </Button>
          <Button variant="default" mode="outline" startIcon={<ArrowPathIcon />}>
            Обновить
          </Button>
          <Button variant="default" mode="outline" startIcon={<ArrowDownTrayIcon />}>
            Бекап
          </Button>
        </Sub>
      </div>
    </Section>
  ),
}

export const ActionGroups: Story = {
  name: 'Action groups',
  render: () => (
    <Section title="Дополнительные группы">
      <div className="space-y-6">
        <Sub title="Навигация">
          <Button variant="default" mode="outline" startIcon={<ArrowLeftIcon />}>
            Назад
          </Button>
          <Button variant="default" mode="outline" startIcon={<ArrowRightIcon />}>
            Вперёд
          </Button>
          <Button variant="default" mode="outline" startIcon={<ArrowPathIcon />}>
            Обновить
          </Button>
        </Sub>
        <Sub title="Файлы">
          <Button variant="default" mode="outline" startIcon={<ArrowUpTrayIcon />}>
            Загрузить
          </Button>
          <Button variant="default" mode="outline" startIcon={<ArrowDownTrayIcon />}>
            Скачать
          </Button>
          <Button variant="default" mode="outline" startIcon={<ShareIcon />}>
            Поделиться
          </Button>
          <Button variant="default" mode="outline" startIcon={<PrinterIcon />}>
            Печать
          </Button>
          <Button variant="default" mode="outline" startIcon={<ClipboardDocumentIcon />}>
            Копировать
          </Button>
        </Sub>
        <Sub title="Коммуникация">
          <Button variant="default" mode="outline" startIcon={<PaperAirplaneIcon />}>
            Отправить
          </Button>
          <Button variant="default" mode="outline" startIcon={<ShareIcon />}>
            Поделиться
          </Button>
          <Button variant="default" mode="outline" startIcon={<UserPlusIcon />}>
            Подписаться
          </Button>
        </Sub>
        <Sub title="Настройки">
          <Button variant="default" mode="outline" startIcon={<Cog6ToothIcon />}>
            Настройки
          </Button>
          <Button variant="default" mode="outline" startIcon={<ClockIcon />}>
            История
          </Button>
          <Button variant="default" mode="outline" startIcon={<DocumentTextIcon />}>
            Логи
          </Button>
        </Sub>
      </div>
    </Section>
  ),
}
