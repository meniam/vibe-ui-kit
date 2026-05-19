# Select

A dropdown select component built on top of Radix UI Select. Composed of separate primitives: trigger, content, items, labels, and separators.

---

## Quick Start

```tsx
import {
  SelectRoot,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from 'vibe-ui-kit'

<SelectRoot>
  <SelectTrigger>
    <SelectValue placeholder="Select an option..." />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="one">First</SelectItem>
    <SelectItem value="two">Second</SelectItem>
    <SelectItem value="three">Third</SelectItem>
  </SelectContent>
</SelectRoot>
```

---

## Component API

The Select is a compound component with the following parts:

| Component | Purpose |
|-----------|---------|
| `SelectRoot` | Root container that manages open state and value |
| `SelectTrigger` | Trigger button with chevron icon; accepts `variant` and `size` |
| `SelectValue` | Displays the current selected value or `placeholder` |
| `SelectContent` | Dropdown panel with options; renders via Portal |
| `SelectItem` | List item; shows checkmark when selected |
| `SelectLabel` | Group header (non-interactive) |
| `SelectSeparator` | Horizontal divider within the list |
| `SelectGroup` | Semantic grouping of items |
| `SelectScrollUpButton` / `SelectScrollDownButton` | Scroll indicators for long lists |

---

## Props

### SelectTrigger

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `SelectVariant` | `'default'` | Color variant of the trigger |
| `size` | `SelectSize` | `'md'` | Size of the trigger |
| `className` | `string` | — | Additional CSS classes |
| `children` | `ReactNode` | — | Usually `<SelectValue />` |

### SelectContent

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `position` | `'popper' \| 'item-aligned'` | `'popper'` | Positioning strategy |
| `className` | `string` | — | Additional CSS classes |

### SelectItem

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `string` | — | Unique value of the item |
| `disabled` | `boolean` | `false` | Disables the item |
| `className` | `string` | — | Additional CSS classes |

### SelectRoot

Accepts all Radix `Select.Root` props: `value`, `defaultValue`, `onValueChange`, `open`, `defaultOpen`, `onOpenChange`, `disabled`, `name`, `required`, and more.

---

## Variants — Trigger Colors

Use variants to communicate the state or importance of the field.

| variant | Visual | Use case |
|---------|--------|----------|
| `default` | Gray border | Standard form field |
| `muted` | Muted background | Less prominent field, filter dropdowns |
| `info` | Blue border | Informational selections |
| `success` | Green border | Valid/completed state |
| `warning` | Yellow border | Warning state, needs attention |
| `danger` | Red border | Error state, destructive actions |

```tsx
// Danger variant for destructive selection
<SelectRoot>
  <SelectTrigger variant="danger">
    <SelectValue placeholder="Delete option..." />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="soft">Soft delete</SelectItem>
    <SelectItem value="hard">Hard delete</SelectItem>
  </SelectContent>
</SelectRoot>
```

---

## Sizes

| size | Height | Text size |
|------|--------|-----------|
| `xs` | h-8 (32px) | text-xs |
| `sm` | h-9 (36px) | text-sm |
| `md` | h-10 (40px) | text-md |
| `lg` | h-11 (44px) | text-lg |
| `xl` | h-12 (48px) | text-xl |

Height matches Input and Button for easy form alignment.

```tsx
// Size variations in a form
<div className="flex items-center gap-2">
  <SelectRoot>
    <SelectTrigger size="sm" className="w-32">
      <SelectValue placeholder="Sort" />
    </SelectTrigger>
    <SelectContent>
      <SelectItem value="newest">Newest</SelectItem>
      <SelectItem value="oldest">Oldest</SelectItem>
    </SelectContent>
  </SelectRoot>

  <Input size="sm" placeholder="Search..." />

  <Button size="sm">Apply</Button>
</div>
```

---

## Usage Patterns

### Controlled Component

```tsx
import * as React from 'react'
import {
  SelectRoot,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from 'vibe-ui-kit'

function CountrySelector() {
  const [country, setCountry] = React.useState('us')

  return (
    <SelectRoot value={country} onValueChange={setCountry}>
      <SelectTrigger>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="us">United States</SelectItem>
        <SelectItem value="uk">United Kingdom</SelectItem>
        <SelectItem value="ca">Canada</SelectItem>
        <SelectItem value="au">Australia</SelectItem>
      </SelectContent>
    </SelectRoot>
  )
}
```

### With Groups and Labels

Organize long lists into logical categories:

```tsx
<SelectRoot>
  <SelectTrigger>
    <SelectValue placeholder="Select role..." />
  </SelectTrigger>
  <SelectContent>
    <SelectGroup>
      <SelectLabel>Engineering</SelectLabel>
      <SelectItem value="frontend">Frontend Developer</SelectItem>
      <SelectItem value="backend">Backend Developer</SelectItem>
      <SelectItem value="devops">DevOps Engineer</SelectItem>
    </SelectGroup>

    <SelectSeparator />

    <SelectGroup>
      <SelectLabel>Design</SelectLabel>
      <SelectItem value="ui">UI Designer</SelectItem>
      <SelectItem value="ux">UX Researcher</SelectItem>
      <SelectItem value="product">Product Designer</SelectItem>
    </SelectGroup>

    <SelectSeparator />

    <SelectGroup>
      <SelectLabel>Management</SelectLabel>
      <SelectItem value="pm">Product Manager</SelectItem>
      <SelectItem value="em">Engineering Manager</SelectItem>
    </SelectGroup>
  </SelectContent>
</SelectRoot>
```

### Disabled State

Disable the entire select or individual items:

```tsx
// Entire select disabled
<SelectRoot disabled>
  <SelectTrigger>
    <SelectValue placeholder="Unavailable" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="a">Option A</SelectItem>
  </SelectContent>
</SelectRoot>

// Specific items disabled
<SelectRoot>
  <SelectTrigger>
    <SelectValue placeholder="Choose plan..." />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="free">Free</SelectItem>
    <SelectItem value="pro">Pro ($9/mo)</SelectItem>
    <SelectItem value="enterprise" disabled>
      Enterprise (Contact sales)
    </SelectItem>
  </SelectContent>
</SelectRoot>
```

### With Form Validation

```tsx
import { Field } from 'vibe-ui-kit'

function FormWithSelect() {
  const [error, setError] = React.useState<string | null>(null)

  return (
    <Field
      label="Priority"
      required
      error={error}
      helperText={!error ? "Select the task priority" : undefined}
    >
      <SelectRoot
        onValueChange={(value) => {
          setError(value === 'low' ? 'Low priority requires manager approval' : null)
        }}
      >
        <SelectTrigger variant={error ? 'danger' : 'default'}>
          <SelectValue placeholder="Select priority..." />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="high">High</SelectItem>
          <SelectItem value="medium">Medium</SelectItem>
          <SelectItem value="low">Low</SelectItem>
        </SelectContent>
      </SelectRoot>
    </Field>
  )
}
```

### In a Data Table Filter

```tsx
import { DataTable } from 'vibe-ui-kit'

function StatusFilter() {
  const [status, setStatus] = React.useState('all')

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-default-500">Status:</span>
      <SelectRoot value={status} onValueChange={setStatus}>
        <SelectTrigger size="sm" variant="muted" className="w-36">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All statuses</SelectItem>
          <SelectItem value="active">Active</SelectItem>
          <SelectItem value="pending">Pending</SelectItem>
          <SelectItem value="archived">Archived</SelectItem>
        </SelectContent>
      </SelectRoot>
    </div>
  )
}
```

### Multi-step Selection

```tsx
function RegionSelector() {
  const [continent, setContinent] = React.useState('')
  const [country, setCountry] = React.useState('')

  const countries = {
    europe: ['Germany', 'France', 'Spain', 'Italy'],
    asia: ['China', 'Japan', 'Korea', 'India'],
    americas: ['USA', 'Canada', 'Brazil', 'Mexico'],
  }

  return (
    <div className="flex gap-2">
      <SelectRoot value={continent} onValueChange={(v) => { setContinent(v); setCountry(''); }}>
        <SelectTrigger className="w-40">
          <SelectValue placeholder="Continent..." />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="europe">Europe</SelectItem>
          <SelectItem value="asia">Asia</SelectItem>
          <SelectItem value="americas">Americas</SelectItem>
        </SelectContent>
      </SelectRoot>

      <SelectRoot value={country} onValueChange={setCountry} disabled={!continent}>
        <SelectTrigger className="w-40" variant={!continent ? 'muted' : 'default'}>
          <SelectValue placeholder={continent ? "Country..." : "Select continent first"} />
        </SelectTrigger>
        <SelectContent>
          {continent && countries[continent as keyof typeof countries].map(c => (
            <SelectItem key={c} value={c.toLowerCase()}>{c}</SelectItem>
          ))}
        </SelectContent>
      </SelectRoot>
    </div>
  )
}
```

---

## Positioning

### Popper (default)

The content is positioned relative to the trigger with collision detection. Best for most use cases.

```tsx
<SelectContent position="popper">
  {/* Items */}
</SelectContent>
```

### Item-Aligned

Aligns the selected item with the trigger. Useful when you want the dropdown to feel like an extension of the trigger.

```tsx
<SelectContent position="item-aligned">
  {/* Items */}
</SelectContent>
```

---

## Styling Tips

### Width Control

The trigger doesn't have a fixed width by default. Control it via `className`:

```tsx
// Fixed width
<SelectTrigger className="w-48">...

// Full width
<SelectTrigger className="w-full">...

// Min width
<SelectTrigger className="min-w-[200px]">...
```

### Custom Item Rendering

While SelectItem only accepts text children, you can achieve rich content using CSS:

```tsx
<SelectItem value="user-1" className="flex items-center gap-2">
  <Avatar size="xs" src="/avatars/john.jpg" />
  <span>John Doe</span>
  <Badge size="xs" className="ml-auto">Admin</Badge>
</SelectItem>
```

---

## Accessibility

- Full keyboard navigation (Arrow keys, Home, End, Enter, Escape)
- ARIA attributes managed automatically
- Focus trapping within the dropdown
- Type-ahead support (press letter keys to jump to items)
- Screen reader announcements for selection changes

---

## TypeScript

```ts
import type {
  SelectTriggerProps,
  SelectContentProps,
  SelectItemProps,
  SelectLabelProps,
  SelectSeparatorProps,
  SelectVariant,
  SelectSize,
} from 'vibe-ui-kit'
```

---

## tv() Configs

For extending styles in other components:

```ts
import {
  selectTrigger,
  selectContent,
  selectItem,
  selectItemIndicator,
  selectLabel,
  selectSeparator,
  selectScrollButton,
  selectViewport,
} from 'vibe-ui-kit'

// Extend trigger styles
const customTrigger = tv([
  selectTrigger({ variant: 'default', size: 'md' }),
  'my-custom-class',
])
```

---

## See Also

- [props.md](../props.md) — variant, size, disabled patterns
- [colors.md](../colors.md) — color palette reference
- [Field](../components/field.md) — form field wrapper
- [Input](../components/input.md) — matching sizes for forms
