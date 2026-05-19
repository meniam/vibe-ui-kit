/**
 * Slider — ползунок на основе Radix UI Slider.
 *
 * variant: default | primary | success | warning | danger (Default: primary)
 * size: xs | sm | md | lg | xl (Default: md)
 *
 * Удобный враппер `Slider` автоматически собирает SliderRoot + SliderTrack + SliderRange + SliderThumb(s).
 * Количество ползунков определяется по длине массива value / defaultValue (по умолчанию 1).
 *
 * Составной API (для ручной сборки):
 *   SliderRoot — корневой контейнер; принимает size
 *   SliderTrack — трек (дорожка); принимает size
 *   SliderRange — заполненная часть трека; принимает variant
 *   SliderThumb — точка-ползунок; принимает variant и size
 *
 * @example
 *   <Slider defaultValue={[40]} min={0} max={100} variant="primary" size="md" />
 */
import * as RadixSlider from '@radix-ui/react-slider'
import * as React from 'react'

import {
  sliderRange,
  sliderRoot,
  sliderThumb,
  sliderTrack,
  type SliderSize,
  type SliderVariant,
} from './Slider.variants'

import { cn } from '@/lib/utils'

// ── Primitives ────────────────────────────────────────────────────────────────

export type SliderRootProps = React.ComponentPropsWithoutRef<typeof RadixSlider.Root> & {
  size?: SliderSize
}

function SliderRoot({ size = 'md', className, ...props }: SliderRootProps) {
  return <RadixSlider.Root className={cn(sliderRoot({ size }), className)} {...props} />
}

SliderRoot.displayName = 'SliderRoot'

export type SliderTrackProps = React.ComponentPropsWithoutRef<typeof RadixSlider.Track> & {
  size?: SliderSize
}

function SliderTrack({ size = 'md', className, ...props }: SliderTrackProps) {
  return <RadixSlider.Track className={cn(sliderTrack({ size }), className)} {...props} />
}

SliderTrack.displayName = 'SliderTrack'

export type SliderRangeProps = React.ComponentPropsWithoutRef<typeof RadixSlider.Range> & {
  variant?: SliderVariant
}

function SliderRange({ variant = 'primary', className, ...props }: SliderRangeProps) {
  return <RadixSlider.Range className={cn(sliderRange({ variant }), className)} {...props} />
}

SliderRange.displayName = 'SliderRange'

export type SliderThumbProps = React.ComponentPropsWithoutRef<typeof RadixSlider.Thumb> & {
  variant?: SliderVariant
  size?: SliderSize
}

function SliderThumb({ variant = 'primary', size = 'md', className, ...props }: SliderThumbProps) {
  return <RadixSlider.Thumb className={cn(sliderThumb({ variant, size }), className)} {...props} />
}

SliderThumb.displayName = 'SliderThumb'

// ── Convenience wrapper ───────────────────────────────────────────────────────

export interface SliderProps extends Omit<
  React.ComponentPropsWithoutRef<typeof RadixSlider.Root>,
  'children'
> {
  variant?: SliderVariant
  size?: SliderSize
}

function Slider({ variant = 'primary', size = 'md', className, ...props }: SliderProps) {
  const thumbCount = Array.isArray(props.value)
    ? props.value.length
    : Array.isArray(props.defaultValue)
      ? props.defaultValue.length
      : 1

  return (
    <SliderRoot size={size} className={className} {...props}>
      <SliderTrack size={size}>
        <SliderRange variant={variant} />
      </SliderTrack>
      {Array.from({ length: thumbCount }).map((_, i) => (
        <SliderThumb key={i} variant={variant} size={size} />
      ))}
    </SliderRoot>
  )
}

Slider.displayName = 'Slider'

export { Slider, SliderRoot, SliderTrack, SliderRange, SliderThumb }
