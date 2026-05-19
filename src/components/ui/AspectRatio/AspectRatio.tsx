/**
 * AspectRatio — обёртка над Radix UI AspectRatio, фиксирует соотношение сторон контейнера.
 *
 * Принимает prop ratio (число, Default: 1). Содержимое растягивается на весь контейнер.
 * Используется для изображений, видео и других медиа-элементов.
 *
 * Variant / mode / size не предусмотрены.
 *
 * @example
 *   <AspectRatio ratio={16 / 9}>
 *     <img src="photo.jpg" alt="Фото" className="object-cover w-full h-full" />
 *   </AspectRatio>
 */
import {
  AspectRatio as RadixAspectRatio,
  type AspectRatioProps,
} from '@radix-ui/react-aspect-ratio'

const AspectRatio = RadixAspectRatio

AspectRatio.displayName = 'AspectRatio'

export { AspectRatio }
export type { AspectRatioProps }
