/**
 * Command — палитра команд с поиском на базе cmdk.
 *
 * Составной API:
 *   CommandRoot      — корневой контейнер cmdk.
 *   CommandInput     — поле ввода с иконкой поиска.
 *   CommandList      — прокручиваемый список результатов (max-h 300px).
 *   CommandEmpty     — сообщение при пустых результатах.
 *   CommandGroup     — именованная группа элементов.
 *   CommandItem      — отдельный пункт списка.
 *   CommandSeparator — горизонтальный разделитель между группами.
 *   CommandShortcut  — метка клавиатурного шортката (выравнивается вправо).
 *   CommandDialog    — Command внутри Dialog (открывается через `open` / `onOpenChange`).
 *
 * @example
 *   <CommandRoot>
 *     <CommandInput placeholder="Поиск..." />
 *     <CommandList>
 *       <CommandEmpty>Ничего не найдено.</CommandEmpty>
 *       <CommandGroup heading="Действия">
 *         <CommandItem onSelect={() => run()}>Запустить</CommandItem>
 *       </CommandGroup>
 *     </CommandList>
 *   </CommandRoot>
 */
import {
  Command as CmdkRoot,
  CommandEmpty as CmdkEmpty,
  CommandGroup as CmdkGroup,
  CommandInput as CmdkInput,
  CommandItem as CmdkItem,
  CommandList as CmdkList,
  CommandSeparator as CmdkSeparator,
} from 'cmdk'
import * as React from 'react'

import {
  commandEmpty,
  commandGroup,
  commandInput,
  commandInputWrapper,
  commandItem,
  commandList,
  commandRoot,
  commandSeparator,
  commandShortcut,
} from './Command.variants'

import { DialogContent, DialogRoot } from '@/components/ui/Dialog'
import { cn } from '@/lib/utils'

const SearchIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      d="M9 3.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11ZM2 9a7 7 0 1 1 12.452 4.391l3.328 3.329a.75.75 0 1 1-1.06 1.06l-3.329-3.328A7 7 0 0 1 2 9Z"
      clipRule="evenodd"
    />
  </svg>
)

export type CommandRootProps = React.ComponentPropsWithoutRef<typeof CmdkRoot>

function CommandRoot({ className, ...props }: CommandRootProps) {
  return <CmdkRoot className={cn(commandRoot(), className)} {...props} />
}

CommandRoot.displayName = 'CommandRoot'

export type CommandInputProps = React.ComponentPropsWithoutRef<typeof CmdkInput>

function CommandInput({ className, ...props }: CommandInputProps) {
  return (
    <div className={cn(commandInputWrapper())} cmdk-input-wrapper="">
      <SearchIcon />
      <CmdkInput className={cn(commandInput(), className)} {...props} />
    </div>
  )
}

CommandInput.displayName = 'CommandInput'

export type CommandListProps = React.ComponentPropsWithoutRef<typeof CmdkList>

function CommandList({ className, ...props }: CommandListProps) {
  return <CmdkList className={cn(commandList(), className)} {...props} />
}

CommandList.displayName = 'CommandList'

export type CommandEmptyProps = React.ComponentPropsWithoutRef<typeof CmdkEmpty>

function CommandEmpty({ className, ...props }: CommandEmptyProps) {
  return <CmdkEmpty className={cn(commandEmpty(), className)} {...props} />
}

CommandEmpty.displayName = 'CommandEmpty'

export type CommandGroupProps = React.ComponentPropsWithoutRef<typeof CmdkGroup>

function CommandGroup({ className, ...props }: CommandGroupProps) {
  return <CmdkGroup className={cn(commandGroup(), className)} {...props} />
}

CommandGroup.displayName = 'CommandGroup'

export type CommandSeparatorProps = React.ComponentPropsWithoutRef<typeof CmdkSeparator>

function CommandSeparator({ className, ...props }: CommandSeparatorProps) {
  return <CmdkSeparator className={cn(commandSeparator(), className)} {...props} />
}

CommandSeparator.displayName = 'CommandSeparator'

export type CommandItemProps = React.ComponentPropsWithoutRef<typeof CmdkItem>

function CommandItem({ className, ...props }: CommandItemProps) {
  return <CmdkItem className={cn(commandItem(), className)} {...props} />
}

CommandItem.displayName = 'CommandItem'

export type CommandShortcutProps = React.HTMLAttributes<HTMLSpanElement>

function CommandShortcut({ className, ...props }: CommandShortcutProps) {
  return <span className={cn(commandShortcut(), className)} {...props} />
}

CommandShortcut.displayName = 'CommandShortcut'

// ── CommandDialog ─────────────────────────────────────────────────────────────

export interface CommandDialogProps {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  children?: React.ReactNode
}

function CommandDialog({ children, open, onOpenChange }: CommandDialogProps) {
  return (
    <DialogRoot
      {...(open !== undefined && { open })}
      {...(onOpenChange !== undefined && { onOpenChange })}
    >
      <DialogContent size="sm" showClose={false} className="overflow-hidden p-0 shadow-lg">
        <CommandRoot className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-default-500 [&_[cmdk-group]:not([hidden])_~[cmdk-group]]:pt-0 [&_[cmdk-group]]:px-2 [&_[cmdk-input-wrapper]_svg]:h-5 [&_[cmdk-input-wrapper]_svg]:w-5 [&_[cmdk-input]]:h-12 [&_[cmdk-item]]:px-2 [&_[cmdk-item]]:py-3 [&_[cmdk-item]_svg]:h-5 [&_[cmdk-item]_svg]:w-5">
          {children}
        </CommandRoot>
      </DialogContent>
    </DialogRoot>
  )
}

CommandDialog.displayName = 'CommandDialog'

export {
  CommandRoot,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandSeparator,
  CommandItem,
  CommandShortcut,
  CommandDialog,
}
