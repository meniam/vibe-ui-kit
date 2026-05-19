/**
 * Avatar — аватар пользователя с изображением и текстовым fallback.
 *
 * variant: default | primary | secondary | success | warning | danger | info | light | dark | muted
 *          (Default: default) — цветовая схема fallback-фона
 * size: xs | sm | md | lg | xl (Default: md) — размер контейнера и шрифта
 *
 * Удобный компонент Avatar объединяет AvatarRoot + AvatarImage + AvatarFallback.
 * Составной API для ручной сборки: AvatarRoot, AvatarImage, AvatarFallback.
 *
 * Prop fallback принимает полное имя — компонент сам извлекает инициалы (до двух слов).
 * Если src не задан, отображается только fallback.
 *
 * @example
 *   <Avatar src="/user.jpg" alt="Иван Иванов" fallback="Иван Иванов" size="lg" variant="primary" />
 */
import * as RadixAvatar from '@radix-ui/react-avatar'
import * as React from 'react'

import {
  avatarFallback,
  avatarImage,
  avatarRoot,
  type AvatarSize,
  type AvatarVariant,
} from './Avatar.variants'

import { cn } from '@/lib/utils'

// ── Primitives ────────────────────────────────────────────────────────────────

export interface AvatarRootProps extends React.ComponentPropsWithoutRef<typeof RadixAvatar.Root> {
  size?: AvatarSize
}

function AvatarRoot({ size, className, ...props }: AvatarRootProps) {
  return <RadixAvatar.Root className={cn(avatarRoot({ size }), className)} {...props} />
}

AvatarRoot.displayName = 'AvatarRoot'

export type AvatarImageProps = React.ComponentPropsWithoutRef<typeof RadixAvatar.Image>

function AvatarImage({ className, ...props }: AvatarImageProps) {
  return <RadixAvatar.Image className={cn(avatarImage(), className)} {...props} />
}

AvatarImage.displayName = 'AvatarImage'

export interface AvatarFallbackProps extends React.ComponentPropsWithoutRef<
  typeof RadixAvatar.Fallback
> {
  variant?: AvatarVariant
  size?: AvatarSize
}

function AvatarFallback({ variant, size, className, ...props }: AvatarFallbackProps) {
  return (
    <RadixAvatar.Fallback className={cn(avatarFallback({ variant, size }), className)} {...props} />
  )
}

AvatarFallback.displayName = 'AvatarFallback'

// ── Convenience wrapper ───────────────────────────────────────────────────────

export interface AvatarProps {
  src?: string
  alt?: string
  fallback?: string
  size?: AvatarSize
  variant?: AvatarVariant
  className?: string
}

function Avatar({ src, alt, fallback, size = 'md', variant = 'default', className }: AvatarProps) {
  const initials = fallback
    ? fallback
        .split(' ')
        .slice(0, 2)
        .map((w) => w[0])
        .join('')
        .toUpperCase()
    : '?'

  return (
    <AvatarRoot size={size} className={className}>
      {src !== undefined && <AvatarImage src={src} alt={alt ?? fallback ?? ''} />}
      <AvatarFallback variant={variant} size={size}>
        {initials}
      </AvatarFallback>
    </AvatarRoot>
  )
}

Avatar.displayName = 'Avatar'

export { Avatar, AvatarRoot, AvatarImage, AvatarFallback }
