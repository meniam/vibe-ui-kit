// ── Phase 5: Overlays ─────────────────────────────────────────────────────────

export {
  DialogRoot,
  DialogTrigger,
  DialogPortal,
  DialogClose,
  DialogOverlay,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
  dialogOverlay,
  dialogContent,
  dialogHeader,
  dialogTitle,
  dialogDescription,
  dialogFooter,
  dialogClose,
} from './components/ui/Dialog'
export type {
  DialogOverlayProps,
  DialogContentProps,
  DialogHeaderProps,
  DialogFooterProps,
  DialogTitleProps,
  DialogDescriptionProps,
  DialogSize,
} from './components/ui/Dialog'

export {
  AlertDialogRoot,
  AlertDialogTrigger,
  AlertDialogPortal,
  AlertDialogOverlay,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogAction,
  AlertDialogCancel,
  alertDialogOverlay,
  alertDialogContent,
  alertDialogHeader,
  alertDialogFooter,
  alertDialogTitle,
  alertDialogDescription,
} from './components/ui/AlertDialog'
export type {
  AlertDialogOverlayProps,
  AlertDialogContentProps,
  AlertDialogHeaderProps,
  AlertDialogFooterProps,
  AlertDialogTitleProps,
  AlertDialogDescriptionProps,
} from './components/ui/AlertDialog'

export {
  SheetRoot,
  SheetTrigger,
  SheetPortal,
  SheetClose,
  SheetOverlay,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
  sheetOverlay,
  sheetContent,
  sheetHeader,
  sheetFooter,
  sheetTitle,
  sheetDescription,
  sheetClose,
} from './components/ui/Sheet'
export type {
  SheetOverlayProps,
  SheetContentProps,
  SheetHeaderProps,
  SheetFooterProps,
  SheetTitleProps,
  SheetDescriptionProps,
  SheetSide,
} from './components/ui/Sheet'

export {
  DrawerRoot,
  DrawerTrigger,
  DrawerPortal,
  DrawerClose,
  DrawerNestedRoot,
  DrawerOverlay,
  DrawerContent,
  DrawerHeader,
  DrawerFooter,
  DrawerTitle,
  DrawerDescription,
  drawerOverlay,
  drawerContent,
  drawerHandle,
  drawerHeader,
  drawerFooter,
  drawerTitle,
  drawerDescription,
} from './components/ui/Drawer'
export type {
  DrawerOverlayProps,
  DrawerContentProps,
  DrawerHeaderProps,
  DrawerFooterProps,
  DrawerTitleProps,
  DrawerDescriptionProps,
} from './components/ui/Drawer'

export {
  PopoverRoot,
  PopoverTrigger,
  PopoverClose,
  PopoverAnchor,
  PopoverContent,
  popoverContent,
} from './components/ui/Popover'
export type { PopoverContentProps } from './components/ui/Popover'

export {
  HoverCardRoot,
  HoverCardTrigger,
  HoverCardContent,
  hoverCardContent,
} from './components/ui/HoverCard'
export type { HoverCardContentProps } from './components/ui/HoverCard'

export {
  ContextMenuRoot,
  ContextMenuTrigger,
  ContextMenuGroup,
  ContextMenuPortal,
  ContextMenuSub,
  ContextMenuRadioGroup,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuCheckboxItem,
  ContextMenuRadioItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSubTrigger,
  ContextMenuSubContent,
  contextMenuContent,
  contextMenuItem,
  contextMenuCheckboxItem,
  contextMenuRadioItem,
  contextMenuLabel,
  contextMenuSeparator,
  contextMenuShortcut,
  contextMenuSubTrigger,
  contextMenuSubContent,
  contextMenuItemIndicator,
} from './components/ui/ContextMenu'
export type {
  ContextMenuContentProps,
  ContextMenuItemProps,
  ContextMenuCheckboxItemProps,
  ContextMenuRadioItemProps,
  ContextMenuLabelProps,
  ContextMenuSeparatorProps,
  ContextMenuShortcutProps,
  ContextMenuSubTriggerProps,
  ContextMenuSubContentProps,
  ContextMenuItemVariant,
} from './components/ui/ContextMenu'

// ── Phase 6: Complex ─────────────────────────────────────────────────────────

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
  commandRoot,
  commandInputWrapper,
  commandInput,
  commandList,
  commandEmpty,
  commandGroup,
  commandSeparator,
  commandItem,
  commandShortcut,
} from './components/ui/Command'
export type {
  CommandRootProps,
  CommandInputProps,
  CommandListProps,
  CommandEmptyProps,
  CommandGroupProps,
  CommandSeparatorProps,
  CommandItemProps,
  CommandShortcutProps,
  CommandDialogProps,
} from './components/ui/Command'

export { Combobox, comboboxTrigger } from './components/ui/Combobox'
export type { ComboboxProps, ComboboxOption, ComboboxSize } from './components/ui/Combobox'

export { Calendar, calendarClassNames } from './components/ui/Calendar'
export type { CalendarProps } from './components/ui/Calendar'

export { DatePicker, datePickerTrigger } from './components/ui/DatePicker'
export type { DatePickerProps, DatePickerVariant } from './components/ui/DatePicker'

export {
  CarouselRoot,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  useCarousel,
  carouselRoot,
  carouselContent,
  carouselItem,
  carouselButton,
} from './components/ui/Carousel'
export type {
  CarouselRootProps,
  CarouselContentProps,
  CarouselItemProps,
  CarouselPreviousProps,
  CarouselNextProps,
  CarouselApi,
} from './components/ui/Carousel'

export {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  chartContainer,
  chartTooltipContent,
} from './components/ui/Chart'
export type {
  ChartContainerProps,
  ChartTooltipContentProps,
  ChartLegendContentProps,
  ChartConfig,
} from './components/ui/Chart'

export {
  DataTable,
  createColumnHelper,
  dataTableRoot,
  dataTableToolbar,
  dataTablePagination,
} from './components/ui/DataTable'
export type { DataTableProps, ColumnDef } from './components/ui/DataTable'

// ── Phase 7: Utilities ────────────────────────────────────────────────────────

export { AspectRatio, aspectRatio } from './components/ui/AspectRatio'
export type { AspectRatioProps } from './components/ui/AspectRatio'

export { ButtonGroup, buttonGroup } from './components/ui/ButtonGroup'
export type { ButtonGroupProps, ButtonGroupOrientation } from './components/ui/ButtonGroup'

export { Direction, directionRoot } from './components/ui/Direction'
export type { DirectionProps } from './components/ui/Direction'

// ── Utils ─────────────────────────────────────────────────────────────────────

// Utils
export { cn } from './lib/utils'
export { tv } from './lib/tv'
export type { VariantProps } from './lib/tv'

// Components
export { Spinner, spinner } from './components/ui/Spinner'
export type { SpinnerProps, SpinnerVariant, SpinnerSize } from './components/ui/Spinner'

export { Badge, badge } from './components/ui/Badge'
export type { BadgeProps, BadgeVariant, BadgeMode, BadgeSize } from './components/ui/Badge'

export { Separator, separator } from './components/ui/Separator'
export type { SeparatorProps } from './components/ui/Separator'

export { Skeleton, skeleton } from './components/ui/Skeleton'
export type { SkeletonProps } from './components/ui/Skeleton'

export { Kbd, kbd } from './components/ui/Kbd'
export type { KbdProps, KbdSize } from './components/ui/Kbd'

export {
  Avatar,
  AvatarRoot,
  AvatarImage,
  AvatarFallback,
  avatarRoot,
  avatarImage,
  avatarFallback,
} from './components/ui/Avatar'
export type {
  AvatarProps,
  AvatarRootProps,
  AvatarImageProps,
  AvatarFallbackProps,
  AvatarVariant,
  AvatarSize,
} from './components/ui/Avatar'

export { Label, label } from './components/ui/Label'
export type { LabelProps, LabelSize } from './components/ui/Label'

export { Typography, typography } from './components/ui/Typography'
export type { TypographyProps, TypographyVariant } from './components/ui/Typography'

export { Empty, emptyRoot, emptyIcon, emptyTitle, emptyDescription } from './components/ui/Empty'
export type { EmptyProps, EmptySize } from './components/ui/Empty'

// ── Phase 2: Form components ──────────────────────────────────────────────────

export { Textarea, textarea } from './components/ui/Textarea'
export type {
  TextareaProps,
  TextareaVariant,
  TextareaSize,
  TextareaResize,
} from './components/ui/Textarea'

export {
  NativeSelect,
  nativeSelect,
  nativeSelectWrapper,
  nativeSelectIcon,
} from './components/ui/NativeSelect'
export type {
  NativeSelectProps,
  NativeSelectVariant,
  NativeSelectSize,
} from './components/ui/NativeSelect'

export { Checkbox, checkboxRoot, checkboxIndicator } from './components/ui/Checkbox'
export type { CheckboxProps, CheckboxVariant, CheckboxSize } from './components/ui/Checkbox'

export {
  RadioGroupRoot,
  RadioGroupItem,
  radioGroupRoot,
  radioGroupItem,
  radioGroupIndicator,
} from './components/ui/RadioGroup'
export type {
  RadioGroupRootProps,
  RadioGroupItemProps,
  RadioGroupVariant,
  RadioGroupSize,
} from './components/ui/RadioGroup'

export { Switch, switchRoot, switchThumb } from './components/ui/Switch'
export type { SwitchProps, SwitchVariant, SwitchSize } from './components/ui/Switch'

export { Toggle, toggle } from './components/ui/Toggle'
export type { ToggleProps, ToggleVariant, ToggleMode, ToggleSize } from './components/ui/Toggle'

export {
  ToggleGroupRoot,
  ToggleGroupItem,
  toggleGroupRoot,
  toggleGroupItem,
} from './components/ui/ToggleGroup'
export type {
  ToggleGroupRootProps,
  ToggleGroupItemProps,
  ToggleGroupSize,
} from './components/ui/ToggleGroup'

export {
  Slider,
  SliderRoot,
  SliderTrack,
  SliderRange,
  SliderThumb,
  sliderRoot,
  sliderTrack,
  sliderRange,
  sliderThumb,
} from './components/ui/Slider'
export type {
  SliderProps,
  SliderRootProps,
  SliderTrackProps,
  SliderRangeProps,
  SliderThumbProps,
  SliderVariant,
  SliderSize,
} from './components/ui/Slider'

export {
  SelectRoot,
  SelectGroup,
  SelectValue,
  SelectPortal,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectScrollUpButton,
  SelectScrollDownButton,
  selectTrigger,
  selectContent,
  selectItem,
  selectItemIndicator,
  selectLabel,
  selectSeparator,
  selectScrollButton,
  selectViewport,
} from './components/ui/Select'
export type {
  SelectTriggerProps,
  SelectContentProps,
  SelectItemProps,
  SelectLabelProps,
  SelectSeparatorProps,
  SelectVariant,
  SelectSize,
} from './components/ui/Select'

export {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
  InputOTPSeparator,
  inputOTPRoot,
  inputOTPGroup,
  inputOTPSlot,
  inputOTPSeparator,
} from './components/ui/InputOTP'
export type {
  InputOTPProps,
  InputOTPGroupProps,
  InputOTPSlotProps,
  InputOTPSeparatorProps,
  InputOTPVariant,
  InputOTPSize,
} from './components/ui/InputOTP'

export { Field, fieldRoot, fieldHelper } from './components/ui/Field'
export type { FieldProps } from './components/ui/Field'

// ── Phase 4: Containers & Feedback ───────────────────────────────────────────

export {
  AlertRoot,
  AlertTitle,
  AlertDescription,
  alertRoot,
  alertTitle,
  alertDescription,
} from './components/ui/Alert'
export type {
  AlertRootProps,
  AlertTitleProps,
  AlertDescriptionProps,
  AlertVariant,
} from './components/ui/Alert'

export {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  card,
  cardHeader,
  cardTitle,
  cardDescription,
  cardContent,
  cardFooter,
} from './components/ui/Card'
export type {
  CardProps,
  CardHeaderProps,
  CardTitleProps,
  CardDescriptionProps,
  CardContentProps,
  CardFooterProps,
  CardVariant,
} from './components/ui/Card'

export { Progress, progressRoot, progressIndicator } from './components/ui/Progress'
export type { ProgressProps, ProgressVariant, ProgressSize } from './components/ui/Progress'

export {
  AccordionRoot,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
  accordionRoot,
  accordionItem,
  accordionTrigger,
  accordionContent,
  accordionContentInner,
} from './components/ui/Accordion'
export type {
  AccordionRootProps,
  AccordionItemProps,
  AccordionTriggerProps,
  AccordionContentProps,
} from './components/ui/Accordion'

export {
  CollapsibleRoot,
  CollapsibleTrigger,
  CollapsibleContent,
  collapsibleContent,
} from './components/ui/Collapsible'
export type { CollapsibleContentProps } from './components/ui/Collapsible'

export {
  ScrollArea,
  ScrollAreaRoot,
  ScrollAreaViewport,
  ScrollAreaScrollbar,
  ScrollAreaThumb,
  ScrollAreaCorner,
  scrollAreaRoot,
  scrollAreaViewport,
  scrollAreaScrollbar,
  scrollAreaThumb,
} from './components/ui/ScrollArea'
export type {
  ScrollAreaProps,
  ScrollAreaRootProps,
  ScrollAreaViewportProps,
  ScrollAreaScrollbarProps,
  ScrollAreaThumbProps,
} from './components/ui/ScrollArea'

export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableRow,
  TableHead,
  TableCell,
  TableCaption,
  tableRoot,
  tableHeader,
  tableBody,
  tableFooter,
  tableRow,
  tableHead,
  tableCell,
  tableCaption,
} from './components/ui/Table'
export type {
  TableProps,
  TableHeaderProps,
  TableBodyProps,
  TableFooterProps,
  TableRowProps,
  TableHeadProps,
  TableCellProps,
  TableCaptionProps,
} from './components/ui/Table'

export { Toaster, sonnerConfig } from './components/ui/Sonner'
export type { ToasterProps } from './components/ui/Sonner'

export {
  ToastProvider,
  ToastViewport,
  Toast,
  ToastTitle,
  ToastDescription,
  ToastAction,
  ToastClose,
  toastViewport,
  toastRoot,
  toastTitle,
  toastDescription,
  toastAction,
  toastClose,
} from './components/ui/Toast'
export type {
  ToastViewportProps,
  ToastProps,
  ToastTitleProps,
  ToastDescriptionProps,
  ToastActionProps,
  ToastCloseProps,
  ToastVariant,
} from './components/ui/Toast'

export {
  ResizablePanelGroup,
  ResizablePanel,
  ResizableHandle,
  resizableHandle,
} from './components/ui/Resizable'
export type { ResizableHandleProps, ResizableHandleWithHandle } from './components/ui/Resizable'

// ── Phase 3: Navigation components ───────────────────────────────────────────

export {
  BreadcrumbRoot,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
  breadcrumbRoot,
  breadcrumbList,
  breadcrumbItem,
  breadcrumbLink,
  breadcrumbPage,
  breadcrumbSeparator,
  breadcrumbEllipsis,
} from './components/ui/Breadcrumb'
export type {
  BreadcrumbRootProps,
  BreadcrumbListProps,
  BreadcrumbItemProps,
  BreadcrumbLinkProps,
  BreadcrumbPageProps,
  BreadcrumbSeparatorProps,
  BreadcrumbEllipsisProps,
} from './components/ui/Breadcrumb'

export { Item, item } from './components/ui/Item'
export type { ItemProps, ItemVariant, ItemSize } from './components/ui/Item'

export {
  PaginationRoot,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
  paginationRoot,
  paginationContent,
  paginationLink,
  paginationEllipsis,
} from './components/ui/Pagination'
export type {
  PaginationRootProps,
  PaginationContentProps,
  PaginationItemProps,
  PaginationLinkProps,
  PaginationPreviousProps,
  PaginationNextProps,
  PaginationEllipsisProps,
  PaginationVariant,
  PaginationSize,
} from './components/ui/Pagination'

export {
  TabsRoot,
  TabsList,
  TabsTrigger,
  TabsContent,
  tabsList,
  tabsTrigger,
  tabsContent,
} from './components/ui/Tabs'
export type {
  TabsRootProps,
  TabsListProps,
  TabsTriggerProps,
  TabsContentProps,
  TabsVariant,
  TabsMode,
  TabsSize,
} from './components/ui/Tabs'

export {
  NavigationMenuRoot,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
  NavigationMenuViewport,
  NavigationMenuIndicator,
  navigationMenuRoot,
  navigationMenuList,
  navigationMenuTrigger,
  navigationMenuContent,
  navigationMenuLink,
  navigationMenuViewport,
  navigationMenuIndicator,
} from './components/ui/NavigationMenu'
export type {
  NavigationMenuRootProps,
  NavigationMenuListProps,
  NavigationMenuTriggerProps,
  NavigationMenuContentProps,
  NavigationMenuLinkProps,
  NavigationMenuViewportProps,
  NavigationMenuIndicatorProps,
} from './components/ui/NavigationMenu'

export {
  MenubarRoot,
  MenubarMenu,
  MenubarPortal,
  MenubarSub,
  MenubarRadioGroup,
  MenubarTrigger,
  MenubarContent,
  MenubarItem,
  MenubarCheckboxItem,
  MenubarRadioItem,
  MenubarLabel,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSubTrigger,
  MenubarSubContent,
  menubarRoot,
  menubarTrigger,
  menubarContent,
  menubarItem,
  menubarCheckboxItem,
  menubarRadioItem,
  menubarLabel,
  menubarSeparator,
  menubarShortcut,
  menubarSubTrigger,
  menubarSubContent,
  menubarItemIndicator,
} from './components/ui/Menubar'
export type {
  MenubarRootProps,
  MenubarTriggerProps,
  MenubarContentProps,
  MenubarItemProps,
  MenubarCheckboxItemProps,
  MenubarRadioItemProps,
  MenubarLabelProps,
  MenubarSeparatorProps,
  MenubarShortcutProps,
  MenubarSubTriggerProps,
  MenubarSubContentProps,
  MenubarItemVariant,
} from './components/ui/Menubar'

export {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  sidebarRoot,
  sidebarHeader,
  sidebarContent,
  sidebarFooter,
  sidebarGroup,
  sidebarGroupLabel,
  sidebarMenu,
  sidebarMenuItem,
  sidebarMenuButton,
} from './components/ui/Sidebar'
export type {
  SidebarProps,
  SidebarHeaderProps,
  SidebarContentProps,
  SidebarFooterProps,
  SidebarGroupProps,
  SidebarGroupLabelProps,
  SidebarMenuProps,
  SidebarMenuItemProps,
  SidebarMenuButtonProps,
  SidebarVariant,
  SidebarWidth,
} from './components/ui/Sidebar'

// ── Core components ───────────────────────────────────────────────────────────

export { Button, button } from './components/ui/Button'
export type { ButtonProps, ButtonVariant, ButtonMode, ButtonSize } from './components/ui/Button'

export {
  Input,
  input,
  inputWrapper,
  inputIconSlot,
  inputIconInner,
  materialLabel,
} from './components/ui/Input'
export type { InputProps, InputVariant, InputSize, InputMode } from './components/ui/Input'

export {
  DropdownMenu,
  DropdownMenuPortal,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  dropdownMenuContent,
  dropdownMenuSubContent,
  dropdownMenuItem,
  dropdownMenuCheckboxItem,
  dropdownMenuRadioItem,
  dropdownMenuLabel,
  dropdownMenuSeparator,
  dropdownMenuShortcut,
  dropdownMenuSubTrigger,
  dropdownMenuItemIndicator,
} from './components/ui/DropdownMenu'
export type {
  DropdownMenuContentProps,
  DropdownMenuItemProps,
  DropdownMenuCheckboxItemProps,
  DropdownMenuRadioItemProps,
  DropdownMenuLabelProps,
  DropdownMenuSeparatorProps,
  DropdownMenuShortcutProps,
  DropdownMenuSubTriggerProps,
  DropdownMenuSubContentProps,
} from './components/ui/DropdownMenu'

export {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
  InputGroupInput,
  InputGroupTextarea,
  inputGroup,
  inputGroupAddon,
  inputGroupInput,
  inputGroupTextarea,
} from './components/ui/InputGroup'
export type {
  InputGroupProps,
  InputGroupAddonProps,
  InputGroupButtonProps,
  InputGroupTextProps,
  InputGroupInputProps,
  InputGroupTextareaProps,
  InputGroupVariant,
  InputGroupAddonAlign,
  InputGroupInputSize,
} from './components/ui/InputGroup'

export {
  Tooltip,
  TooltipProvider,
  TooltipRoot,
  TooltipTrigger,
  TooltipContent,
  tooltipContent,
  tooltipArrow,
} from './components/ui/Tooltip'
export type {
  TooltipProps,
  TooltipProviderProps,
  TooltipContentProps,
  TooltipView,
} from './components/ui/Tooltip'
