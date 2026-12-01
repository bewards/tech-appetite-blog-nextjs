'use client'

import { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import Image from './Image'

/**
 * Image carousel for MDX posts, built on embla-carousel. Registered in MDXComponents.tsx rather
 * than imported from a post: it uses hooks, and MDX imports are bundled into the server render.
 *
 * Usage (MDX, no import needed):
 *   <ImageCarousel
 *     slidesToShow={2}
 *     aspect="16 / 9"
 *     images={[
 *       { src: '/static/images/...', alt: 'Descriptive alt', caption: 'Optional caption' },
 *     ]}
 *   />
 *
 * Props:
 *   images        – { src, alt, caption? }[]
 *   slidesToShow  – slides visible at once on desktop, 1–4 (default 3). Phones show 1, tablets 2.
 *   aspect        – CSS aspect-ratio of each slide (default "16 / 9")
 *   fit           – "cover" crops to fill the slide, "contain" letterboxes (default "cover")
 *
 * Each slide links to the full-size image in a new tab.
 */

type CarouselImage = { src: string; alt: string; caption?: string }

type ImageCarouselProps = {
  images: CarouselImage[]
  slidesToShow?: 1 | 2 | 3 | 4
  aspect?: string
  fit?: 'cover' | 'contain'
}

// Full class strings so Tailwind picks them up when it scans this file
const SLIDE_BASIS: Record<number, string> = {
  1: 'basis-full',
  2: 'basis-full sm:basis-1/2',
  3: 'basis-full sm:basis-1/2 md:basis-1/3',
  4: 'basis-full sm:basis-1/2 md:basis-1/4',
}

const IMAGE_FIT = {
  cover: 'object-cover',
  contain: 'object-contain',
}

const ArrowIcon = ({ direction }: { direction: 'prev' | 'next' }) => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" className="fill-current">
    <path
      d={
        direction === 'prev'
          ? 'M15.4 7.4 14 6l-6 6 6 6 1.4-1.4L10.8 12z'
          : 'M8.6 16.6 10 18l6-6-6-6-1.4 1.4 4.6 4.6z'
      }
    />
  </svg>
)

const ImageCarousel = ({
  images,
  slidesToShow = 3,
  aspect = '16 / 9',
  fit = 'cover',
}: ImageCarouselProps) => {
  const perView = Math.min(Math.max(slidesToShow, 1), 4)
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: 'start', slidesToScroll: 'auto' })
  const [snaps, setSnaps] = useState<number[]>([])
  const [selected, setSelected] = useState(0)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(false)

  const sync = useCallback(() => {
    if (!emblaApi) return
    setSnaps(emblaApi.scrollSnapList())
    setSelected(emblaApi.selectedScrollSnap())
    setCanPrev(emblaApi.canScrollPrev())
    setCanNext(emblaApi.canScrollNext())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    sync()
    emblaApi.on('select', sync).on('reInit', sync)
    return () => {
      emblaApi.off('select', sync).off('reInit', sync)
    }
  }, [emblaApi, sync])

  const sizes = `(min-width: 768px) ${Math.round(100 / perView)}vw, (min-width: 640px) 50vw, 100vw`
  const buttonClass =
    'flex h-9 w-9 items-center justify-center rounded-full border border-gray-300 text-gray-700 transition-colors hover:border-primary-500 hover:text-primary-500 disabled:cursor-default disabled:opacity-30 disabled:hover:border-gray-300 disabled:hover:text-gray-700 dark:border-gray-600 dark:text-gray-200 dark:hover:border-primary-400 dark:hover:text-primary-400 dark:disabled:hover:border-gray-600 dark:disabled:hover:text-gray-200'

  return (
    <section
      className="not-prose my-8"
      aria-roledescription="carousel"
      aria-label={`Image carousel, ${images.length} images`}
    >
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="-ml-3 flex touch-pan-y">
          {images.map((image, index) => (
            <figure
              key={image.src}
              className={`min-w-0 shrink-0 grow-0 pl-3 ${SLIDE_BASIS[perView]}`}
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${images.length}`}
            >
              <a
                href={image.src}
                target="_blank"
                rel="noopener noreferrer"
                className="relative block overflow-hidden rounded-lg bg-gray-100 ring-1 ring-gray-200 dark:bg-gray-900 dark:ring-gray-700"
                style={{ aspectRatio: aspect }}
                title="Open full-size image"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes={sizes}
                  className={`${IMAGE_FIT[fit]} transition-transform duration-300 hover:scale-[1.02]`}
                />
              </a>
              {image.caption && (
                <figcaption className="mt-2 text-center text-sm text-gray-600 dark:text-gray-400">
                  {image.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      </div>

      {snaps.length > 1 && (
        <div className="mt-4 flex items-center justify-between gap-4">
          <button
            type="button"
            className={buttonClass}
            onClick={() => emblaApi?.scrollPrev()}
            disabled={!canPrev}
            aria-label="Previous images"
          >
            <ArrowIcon direction="prev" />
          </button>
          <div className="flex flex-wrap justify-center gap-2">
            {snaps.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => emblaApi?.scrollTo(index)}
                aria-label={`Go to slide group ${index + 1}`}
                aria-current={index === selected}
                className={`h-2.5 rounded-full transition-all ${
                  index === selected
                    ? 'bg-primary-500 dark:bg-primary-400 w-6'
                    : 'w-2.5 bg-gray-300 hover:bg-gray-400 dark:bg-gray-600 dark:hover:bg-gray-500'
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            className={buttonClass}
            onClick={() => emblaApi?.scrollNext()}
            disabled={!canNext}
            aria-label="Next images"
          >
            <ArrowIcon direction="next" />
          </button>
        </div>
      )}
    </section>
  )
}

export default ImageCarousel
