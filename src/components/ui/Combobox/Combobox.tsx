/**
 * Combobox — поле выбора с поиском: Popover + Command внутри.
 *
 * size: sm | md | lg (Default: md)
 *
 * Принимает массив `options: { value, label }[]`. Повторный выбор выбранного значения
 * снимает выделение (передаёт пустую строку в `onValueChange`).
 * Ширина дропдауна автоматически совпадает с шириной триггера.
 *
 * @example
 *   <Combobox
 *     options={[{ value: 'react', label: 'React' }]}
 *     value={value}
 *     onValueChange={setValue}
 *     placeholder="Выберите фреймворк"
 *   />
 */
import * as React from 'react'

import { comboboxTrigger, type ComboboxSize } from './Combobox.variants'

import {
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandRoot,
} from '@/components/ui/Command'
import { PopoverContent, PopoverRoot, PopoverTrigger } from '@/components/ui/Popover'
import { cn } from '@/lib/utils'

const CheckIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    fill="currentColor"
    className="h-4 w-4"
  >
    <path
      fillRule="evenodd"
      d="M12.416 3.376a.75.75 0 0 1 .208 1.04l-5 7.5a.75.75 0 0 1-1.154.114l-3-3a.75.75 0 0 1 1.06-1.06l2.353 2.353 4.493-6.74a.75.75 0 0 1 1.04-.207Z"
      clipRule="evenodd"
    />
  </svg>
)

const ChevronsUpDownIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      d="M10 3a.75.75 0 0 1 .55.24l3.25 3.5a.75.75 0 1 1-1.1 1.02L10 4.852 7.3 7.76a.75.75 0 0 1-1.1-1.02l3.25-3.5A.75.75 0 0 1 10 3Zm-3.76 9.2a.75.75 0 0 1 1.06.04l2.7 2.908 2.7-2.908a.75.75 0 1 1 1.1 1.02l-3.25 3.5a.75.75 0 0 1-1.1 0l-3.25-3.5a.75.75 0 0 1 .04-1.06Z"
      clipRule="evenodd"
    />
  </svg>
)

export interface ComboboxOption {
  value: string
  label: string
}

export interface ComboboxProps {
  options: ComboboxOption[]
  value?: string
  onValueChange?: (value: string) => void
  placeholder?: string
  searchPlaceholder?: string
  emptyText?: string
  size?: ComboboxSize
  disabled?: boolean
  className?: string
}

function Combobox({
  options,
  value,
  onValueChange,
  placeholder = 'Выберите...',
  searchPlaceholder = 'Поиск...',
  emptyText = 'Ничего не найдено.',
  size = 'md',
  disabled = false,
  className,
}: ComboboxProps) {
  const [open, setOpen] = React.useState(false)
  const selected = options.find((o) => o.value === value)

  return (
    <PopoverRoot open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          role="combobox"
          aria-expanded={open}
          disabled={disabled}
          className={cn(comboboxTrigger({ size, hasValue: !!selected }), className)}
        >
          <span className="truncate">{selected ? selected.label : placeholder}</span>
          <ChevronsUpDownIcon />
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0">
        <CommandRoot>
          <CommandInput placeholder={searchPlaceholder} />
          <CommandList>
            <CommandEmpty>{emptyText}</CommandEmpty>
            <CommandGroup>
              {options.map((option) => (
                <CommandItem
                  key={option.value}
                  value={option.value}
                  onSelect={(val) => {
                    onValueChange?.(val === value ? '' : val)
                    setOpen(false)
                  }}
                >
                  {option.value === value && <CheckIcon />}
                  <span className={option.value === value ? '' : 'ml-6'}>{option.label}</span>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </CommandRoot>
      </PopoverContent>
    </PopoverRoot>
  )
}

Combobox.displayName = 'Combobox'

export { Combobox }
