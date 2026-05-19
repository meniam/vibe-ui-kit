/**
 * InputOTP — поле ввода одноразового кода (OTP) на основе input-otp.
 *
 * variant (InputOTPSlot): default | danger (Default: default)
 * size (InputOTPSlot): xs | sm | md | lg | xl (Default: md)
 *
 * Составной API:
 *   InputOTP          — корневой контейнер; принимает `maxLength` и `onChange`
 *   InputOTPGroup     — группа слотов (несколько групп разделяются InputOTPSeparator)
 *   InputOTPSlot      — отдельный символьный слот; требует prop `index`
 *   InputOTPSeparator — визуальный разделитель «-» между группами
 *
 * @example
 *   <InputOTP maxLength={6} onChange={(v) => console.log(v)}>
 *     <InputOTPGroup>
 *       <InputOTPSlot index={0} />
 *       <InputOTPSlot index={1} />
 *       <InputOTPSlot index={2} />
 *     </InputOTPGroup>
 *     <InputOTPSeparator />
 *     <InputOTPGroup>
 *       <InputOTPSlot index={3} />
 *       <InputOTPSlot index={4} />
 *       <InputOTPSlot index={5} />
 *     </InputOTPGroup>
 *   </InputOTP>
 */
import { OTPInput, OTPInputContext } from 'input-otp'
import * as React from 'react'

import {
  inputOTPGroup,
  inputOTPRoot,
  inputOTPSeparator,
  inputOTPSlot,
  type InputOTPSize,
  type InputOTPVariant,
} from './InputOTP.variants'

import { cn } from '@/lib/utils'

// ── Root ──────────────────────────────────────────────────────────────────────

export type InputOTPProps = React.ComponentPropsWithoutRef<typeof OTPInput> & {
  containerClassName?: string
}

function InputOTP({ className, containerClassName, ...props }: InputOTPProps) {
  return (
    <OTPInput
      containerClassName={cn(inputOTPRoot(), containerClassName)}
      className={cn('disabled:cursor-not-allowed', className)}
      {...props}
    />
  )
}

InputOTP.displayName = 'InputOTP'

// ── Group ─────────────────────────────────────────────────────────────────────

export type InputOTPGroupProps = React.HTMLAttributes<HTMLDivElement>

function InputOTPGroup({ className, ...props }: InputOTPGroupProps) {
  return <div className={cn(inputOTPGroup(), className)} {...props} />
}

InputOTPGroup.displayName = 'InputOTPGroup'

// ── Slot ──────────────────────────────────────────────────────────────────────

export interface InputOTPSlotProps extends React.HTMLAttributes<HTMLDivElement> {
  index: number
  variant?: InputOTPVariant
  size?: InputOTPSize
}

function InputOTPSlot({
  index,
  variant = 'default',
  size = 'md',
  className,
  ...props
}: InputOTPSlotProps) {
  const inputOTPContext = React.useContext(OTPInputContext)
  const slot = inputOTPContext.slots[index]

  if (!slot) return null

  const { char, hasFakeCaret, isActive } = slot

  return (
    <div
      className={cn(inputOTPSlot({ variant, size }), className)}
      data-active={isActive}
      {...props}
    >
      {char}
      {hasFakeCaret && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-4 w-px animate-caret-blink bg-default-900 duration-1000" />
        </div>
      )}
    </div>
  )
}

InputOTPSlot.displayName = 'InputOTPSlot'

// ── Separator ─────────────────────────────────────────────────────────────────

export type InputOTPSeparatorProps = React.HTMLAttributes<HTMLDivElement>

function InputOTPSeparator({ className, ...props }: InputOTPSeparatorProps) {
  return (
    <div role="separator" className={cn(inputOTPSeparator(), className)} {...props}>
      <span>-</span>
    </div>
  )
}

InputOTPSeparator.displayName = 'InputOTPSeparator'

export { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator }
