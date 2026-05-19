// Calendar стилизуется через classNames prop DayPicker.
// Этот объект передаётся как classNames в <DayPicker />.
export const calendarClassNames = {
  root: 'p-3',
  months: 'flex flex-col gap-4',
  month: 'flex flex-col gap-4',
  month_caption: 'flex justify-center pt-1 relative items-center',
  caption_label: 'text-sm font-medium',
  nav: 'flex items-center',
  button_previous:
    'absolute left-1 inline-flex h-7 w-7 items-center justify-center rounded-md border border-default-200 bg-white hover:bg-default-100 text-default-600 disabled:opacity-50',
  button_next:
    'absolute right-1 inline-flex h-7 w-7 items-center justify-center rounded-md border border-default-200 bg-white hover:bg-default-100 text-default-600 disabled:opacity-50',
  month_grid: 'w-full border-collapse',
  weekdays: 'flex',
  weekday: 'text-default-500 rounded-md w-9 font-normal text-[0.8rem] text-center',
  week: 'flex w-full mt-2',
  day: 'h-9 w-9 text-center text-sm p-0 relative focus-within:relative focus-within:z-20',
  day_button:
    'h-9 w-9 p-0 font-normal rounded-md hover:bg-default-100 aria-selected:opacity-100 inline-flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-default-500',
  selected:
    '!bg-primary-600 !text-white hover:!bg-primary-600 hover:!text-white focus:!bg-primary-600 focus:!text-white rounded-md',
  today: 'bg-default-100 text-default-900 rounded-md',
  outside:
    'text-default-400 opacity-50 aria-selected:bg-default-100 aria-selected:text-default-400 aria-selected:opacity-30',
  disabled: 'text-default-400 opacity-50',
  range_start: '!rounded-r-none',
  range_end: '!rounded-l-none',
  range_middle:
    'aria-selected:bg-primary-100 aria-selected:text-primary-900 aria-selected:hover:bg-primary-100 aria-selected:hover:text-primary-900 rounded-none',
  hidden: 'invisible',
} as const
