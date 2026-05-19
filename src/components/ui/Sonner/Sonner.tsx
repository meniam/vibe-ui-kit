/**
 * Toaster — тонкий враппер над библиотекой sonner для показа всплывающих уведомлений.
 *
 * Предустановлены: gap=12, richColors=true. Все остальные пропы sonner-Toaster пробрасываются напрямую.
 * Для показа уведомлений используй функции toast() из sonner: toast.success(), toast.error() и т.д.
 * Помести <Toaster /> один раз в корень приложения.
 *
 * @example
 *   // В корне приложения:
 *   <Toaster position="bottom-right" />
 *
 *   // Где угодно в коде:
 *   import { toast } from 'sonner'
 *   toast.success('Сохранено!')
 */
import * as React from 'react'
import { Toaster as SonnerToaster } from 'sonner'

import { sonnerConfig } from './Sonner.variants'

export type ToasterProps = React.ComponentPropsWithoutRef<typeof SonnerToaster>

function Toaster({ ...props }: ToasterProps) {
  return <SonnerToaster gap={sonnerConfig.gap} richColors={sonnerConfig.richColors} {...props} />
}

Toaster.displayName = 'Toaster'

export { Toaster }
