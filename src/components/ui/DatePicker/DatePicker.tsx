/**
 * DatePicker — поле выбора даты: Popover с Calendar внутри.
 *
 * variant: default | danger | success (Default: default)
 *
 * Дата форматируется в русской локали (`ru-RU`). Пока значение не выбрано —
 * отображается `placeholder`. Закрывает Popover после выбора даты.
 *
 * @example
 *   <DatePicker
 *     value={date}
 *     onValueChange={setDate}
 *     variant="default"
 *     placeholder="Выберите дату..."
 *   />
 */
import * as React from 'react'

import { datePickerTrigger, type DatePickerVariant } from './DatePicker.variants'

import { Calendar } from '@/components/ui/Calendar'
import { PopoverContent, PopoverRoot, PopoverTrigger } from '@/components/ui/Popover'
import { cn } from '@/lib/utils'

const CalendarIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      d="M5.75 2a.75.75 0 0 1 .75.75V4h7V2.75a.75.75 0 0 1 1.5 0V4h.25A2.75 2.75 0 0 1 18 6.75v8.5A2.75 2.75 0 0 1 15.25 18H4.75A2.75 2.75 0 0 1 2 15.25v-8.5A2.75 2.75 0 0 1 4.75 4H5V2.75A.75.75 0 0 1 5.75 2Zm-1 5.5c-.69 0-1.25.56-1.25 1.25v6.5c0 .69.56 1.25 1.25 1.25h10.5c.69 0 1.25-.56 1.25-1.25v-6.5c0-.69-.56-1.25-1.25-1.25H4.75Z"
      clipRule="evenodd"
    />
  </svg>
)

export interface DatePickerProps {
  value?: Date
  onValueChange?: (date: Date | undefined) => void
  placeholder?: string
  variant?: DatePickerVariant
  disabled?: boolean
  className?: string
}

function DatePicker({
  value,
  onValueChange,
  placeholder = 'Выберите дату...',
  variant = 'default',
  disabled = false,
  className,
}: DatePickerProps) {
  const [open, setOpen] = React.useState(false)

  const formatted = value
    ? value.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })
    : undefined

  return (
    <PopoverRoot open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          disabled={disabled}
          className={cn(datePickerTrigger({ hasValue: !!value, variant }), className)}
        >
          <CalendarIcon />
          <span>{formatted ?? placeholder}</span>
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="single"
          selected={value}
          onSelect={(date) => {
            onValueChange?.(date)
            setOpen(false)
          }}
          autoFocus
        />
      </PopoverContent>
    </PopoverRoot>
  )
}

DatePicker.displayName = 'DatePicker'

export { DatePicker }
