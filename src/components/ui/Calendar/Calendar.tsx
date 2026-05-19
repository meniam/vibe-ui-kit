/**
 * Calendar — виджет выбора даты на базе react-day-picker (DayPicker v9).
 *
 * Принимает все пропы DayPickerProps. Ключевые:
 *   mode            — "single" | "multiple" | "range" (Default: uncontrolled)
 *   selected        — выбранная дата / массив дат / диапазон
 *   onSelect        — коллбэк при выборе
 *   showOutsideDays — показывать дни соседних месяцев (Default: true)
 *   classNames      — переопределение отдельных классов (мержится с calendarClassNames)
 *
 * Стилизация осуществляется через объект classNames, а не через variant/mode/size.
 * Кастомный Chevron-компонент используется для кнопок навигации по месяцам.
 *
 * @example
 *   <Calendar mode="single" selected={date} onSelect={setDate} />
 */
import * as React from 'react'
import { DayPicker, type DayPickerProps } from 'react-day-picker'

import { calendarClassNames } from './Calendar.variants'

import { cn } from '@/lib/utils'

const ChevronLeftIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    fill="currentColor"
    className="h-4 w-4"
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      d="M12.79 5.23a.75.75 0 01-.02 1.06L8.832 10l3.938 3.71a.75.75 0 11-1.04 1.08l-4.5-4.25a.75.75 0 010-1.08l4.5-4.25a.75.75 0 011.06.02z"
      clipRule="evenodd"
    />
  </svg>
)

const ChevronRightIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    fill="currentColor"
    className="h-4 w-4"
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
      clipRule="evenodd"
    />
  </svg>
)

function CalendarChevron({ orientation }: { orientation?: string }) {
  return orientation === 'left' ? <ChevronLeftIcon /> : <ChevronRightIcon />
}

const calendarComponents = { Chevron: CalendarChevron }

export type CalendarProps = DayPickerProps

function Calendar({ className, classNames, showOutsideDays = true, ...props }: CalendarProps) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn(className)}
      classNames={{ ...calendarClassNames, ...classNames }}
      components={calendarComponents}
      {...props}
    />
  )
}

Calendar.displayName = 'Calendar'

export { Calendar }
