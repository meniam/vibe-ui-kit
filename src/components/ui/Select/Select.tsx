/**
 * Select — dropdown select component based on Radix UI Select.
 *
 * A compound component with the following parts:
 * - SelectRoot: root container (manages open state and value)
 * - SelectTrigger: trigger button with chevron icon; accepts variant and size
 * - SelectContent: dropdown panel with options; position: popper | item-aligned (Default: popper)
 * - SelectItem: list item; marked with checkmark when selected
 * - SelectLabel: group header (non-interactive)
 * - SelectSeparator: horizontal divider within the list
 * - SelectScrollUpButton / SelectScrollDownButton: scroll indicators for long lists
 *
 * variant (SelectTrigger): default | muted | info | success | warning | danger (Default: default)
 * size (SelectTrigger): xs | sm | md | lg | xl (Default: md)
 *
 * @example
 *   <SelectRoot>
 *     <SelectTrigger variant="default" size="md">
 *       <SelectValue placeholder="Choose..." />
 *     </SelectTrigger>
 *     <SelectContent>
 *       <SelectItem value="one">One</SelectItem>
 *       <SelectItem value="two">Two</SelectItem>
 *     </SelectContent>
 *   </SelectRoot>
 */

// Re-export Radix primitives (tightly coupled, no styling needed)
export {
  Root as SelectRoot,
  Group as SelectGroup,
  Value as SelectValue,
  Portal as SelectPortal,
} from '@radix-ui/react-select'

// Export styled components
export {
  SelectTrigger,
  type SelectTriggerProps,
} from './SelectTrigger'

export {
  SelectContent,
  type SelectContentProps,
} from './SelectContent'

export {
  SelectItem,
  type SelectItemProps,
} from './SelectItem'

export {
  SelectLabel,
  type SelectLabelProps,
} from './SelectLabel'

export {
  SelectSeparator,
  type SelectSeparatorProps,
} from './SelectSeparator'

export {
  SelectScrollUpButton,
  SelectScrollDownButton,
} from './SelectScrollButtons'
