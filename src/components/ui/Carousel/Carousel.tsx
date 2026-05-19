/**
 * Carousel — карусель слайдов на базе Embla Carousel.
 *
 * orientation: horizontal | vertical (Default: horizontal) — направление прокрутки
 *
 * Составной API:
 *   CarouselRoot     — корневой контейнер, инициализирует Embla и предоставляет контекст
 *   CarouselContent  — прокручиваемая область (flex-контейнер слайдов)
 *   CarouselItem     — отдельный слайд (role="group")
 *   CarouselPrevious — кнопка «назад», автоматически блокируется на первом слайде
 *   CarouselNext     — кнопка «вперёд», автоматически блокируется на последнем слайде
 *
 * Хук useCarousel() даёт доступ к api Embla и методам scrollPrev/scrollNext
 * из любого дочернего компонента внутри CarouselRoot.
 * Prop opts передаётся напрямую в useEmblaCarousel для тонкой настройки.
 *
 * @example
 *   <CarouselRoot orientation="horizontal">
 *     <CarouselContent>
 *       <CarouselItem>Слайд 1</CarouselItem>
 *       <CarouselItem>Слайд 2</CarouselItem>
 *     </CarouselContent>
 *     <CarouselPrevious />
 *     <CarouselNext />
 *   </CarouselRoot>
 */
import useEmblaCarousel, { type UseEmblaCarouselType } from 'embla-carousel-react'
import * as React from 'react'

import { carouselButton, carouselContent, carouselItem, carouselRoot } from './Carousel.variants'

import { cn } from '@/lib/utils'

type CarouselOrientation = 'horizontal' | 'vertical'
type CarouselApi = UseEmblaCarouselType[1]

interface CarouselContextValue {
  carouselRef: UseEmblaCarouselType[0]
  api: CarouselApi
  orientation: CarouselOrientation
  canScrollPrev: boolean
  canScrollNext: boolean
  scrollPrev: () => void
  scrollNext: () => void
}

const CarouselContext = React.createContext<CarouselContextValue | null>(null)

function useCarousel() {
  const context = React.useContext(CarouselContext)
  if (!context) throw new Error('useCarousel must be used within CarouselRoot')
  return context
}

export interface CarouselRootProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: CarouselOrientation
  opts?: Parameters<typeof useEmblaCarousel>[0]
  setApi?: (api: CarouselApi) => void
}

function CarouselRoot({
  orientation = 'horizontal',
  opts,
  setApi,
  className,
  children,
  ...props
}: CarouselRootProps) {
  const [carouselRef, api] = useEmblaCarousel({
    ...opts,
    axis: orientation === 'horizontal' ? 'x' : 'y',
  })

  const [canScrollPrev, setCanScrollPrev] = React.useState(false)
  const [canScrollNext, setCanScrollNext] = React.useState(false)

  const onSelect = React.useCallback((emblaApi: NonNullable<CarouselApi>) => {
    setCanScrollPrev(emblaApi.canScrollPrev())
    setCanScrollNext(emblaApi.canScrollNext())
  }, [])

  React.useEffect(() => {
    if (!api) return
    setApi?.(api)
    api.on('reInit', onSelect)
    api.on('select', onSelect)
    api.on('init', onSelect)
    return () => {
      api.off('reInit', onSelect)
      api.off('select', onSelect)
      api.off('init', onSelect)
    }
  }, [api, onSelect, setApi])

  const scrollPrev = React.useCallback(() => {
    api?.scrollPrev()
  }, [api])
  const scrollNext = React.useCallback(() => {
    api?.scrollNext()
  }, [api])

  return (
    <CarouselContext.Provider
      value={{
        carouselRef,
        api,
        orientation,
        canScrollPrev,
        canScrollNext,
        scrollPrev,
        scrollNext,
      }}
    >
      <div
        role="region"
        aria-roledescription="carousel"
        className={cn(carouselRoot(), className)}
        {...props}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  )
}

CarouselRoot.displayName = 'CarouselRoot'

export type CarouselContentProps = React.HTMLAttributes<HTMLDivElement>

function CarouselContent({ className, ...props }: CarouselContentProps) {
  const { carouselRef, orientation } = useCarousel()

  return (
    <div ref={carouselRef} className="overflow-hidden">
      <div className={cn(carouselContent({ orientation }), className)} {...props} />
    </div>
  )
}

CarouselContent.displayName = 'CarouselContent'

export type CarouselItemProps = React.HTMLAttributes<HTMLDivElement>

function CarouselItem({ className, ...props }: CarouselItemProps) {
  const { orientation } = useCarousel()

  return (
    <div
      role="group"
      aria-roledescription="slide"
      className={cn(carouselItem({ orientation }), className)}
      {...props}
    />
  )
}

CarouselItem.displayName = 'CarouselItem'

const ChevronLeftIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      d="M12.79 5.23a.75.75 0 01-.02 1.06L8.832 10l3.938 3.71a.75.75 0 11-1.04 1.08l-4.5-4.25a.75.75 0 010-1.08l4.5-4.25a.75.75 0 011.06.02z"
      clipRule="evenodd"
    />
  </svg>
)

const ChevronRightIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
      clipRule="evenodd"
    />
  </svg>
)

export type CarouselPreviousProps = React.ButtonHTMLAttributes<HTMLButtonElement>

function CarouselPrevious({ className, ...props }: CarouselPreviousProps) {
  const { orientation, scrollPrev, canScrollPrev } = useCarousel()

  return (
    <button
      type="button"
      className={cn(carouselButton({ orientation, direction: 'previous' }), className)}
      disabled={!canScrollPrev}
      onClick={scrollPrev}
      aria-label="Предыдущий слайд"
      {...props}
    >
      <ChevronLeftIcon />
    </button>
  )
}

CarouselPrevious.displayName = 'CarouselPrevious'

export type CarouselNextProps = React.ButtonHTMLAttributes<HTMLButtonElement>

function CarouselNext({ className, ...props }: CarouselNextProps) {
  const { orientation, scrollNext, canScrollNext } = useCarousel()

  return (
    <button
      type="button"
      className={cn(carouselButton({ orientation, direction: 'next' }), className)}
      disabled={!canScrollNext}
      onClick={scrollNext}
      aria-label="Следующий слайд"
      {...props}
    >
      <ChevronRightIcon />
    </button>
  )
}

CarouselNext.displayName = 'CarouselNext'

export { CarouselRoot, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext, useCarousel }
export type { CarouselApi }
