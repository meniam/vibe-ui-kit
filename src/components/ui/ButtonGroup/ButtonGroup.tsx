/**
 * ButtonGroup — контейнер для группировки кнопок в единый визуальный блок.
 *
 * orientation: horizontal | vertical (Default: horizontal) — направление группы
 *
 * Автоматически скругляет только крайние углы у первого и последнего дочернего элемента,
 * убирает скругление у промежуточных и накладывает соседние границы через отрицательный отступ.
 *
 * @example
 *   <ButtonGroup orientation="horizontal">
 *     <Button>Первая</Button>
 *     <Button>Вторая</Button>
 *     <Button>Третья</Button>
 *   </ButtonGroup>
 */
import * as React from 'react'

import { buttonGroup, type ButtonGroupOrientation } from './ButtonGroup.variants'

import { cn } from '@/lib/utils'

export interface ButtonGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: ButtonGroupOrientation
}

function ButtonGroup({ orientation = 'horizontal', className, ...props }: ButtonGroupProps) {
  return <div className={cn(buttonGroup({ orientation }), className)} {...props} />
}

ButtonGroup.displayName = 'ButtonGroup'

export { ButtonGroup }
