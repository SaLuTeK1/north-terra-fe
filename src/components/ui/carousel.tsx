"use client"

import * as React from 'react'
import useEmblaCarousel, { type UseEmblaCarouselType } from 'embla-carousel-react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

import { cn } from '@/lib/utils'

import { Button } from './button'

type CarouselApi = UseEmblaCarouselType[1]
type CarouselOptions = UseEmblaCarouselType[0]
type CarouselPlugin = UseEmblaCarouselType[2]

type CarouselContextProps = {
        carouselRef: ReturnType<typeof useEmblaCarousel>[0]
        api: CarouselApi | undefined
        orientation: 'horizontal' | 'vertical'
        scrollPrev: () => void
        scrollNext: () => void
        canScrollPrev: boolean
        canScrollNext: boolean
}

const CarouselContext = React.createContext<CarouselContextProps | null>(null)

function useCarouselContext() {
        const context = React.useContext(CarouselContext)
        if (!context) {
                throw new Error('useCarouselContext must be used inside <Carousel>')
        }
        return context
}

const Carousel = React.forwardRef<
        HTMLDivElement,
        React.HTMLAttributes<HTMLDivElement> & {
                opts?: CarouselOptions
                plugins?: CarouselPlugin[]
                orientation?: 'horizontal' | 'vertical'
        }
>(({ className, children, opts, plugins, orientation = 'horizontal', ...props }, ref) => {
        const [carouselRef, api] = useEmblaCarousel(
                {
                        ...opts,
                        axis: orientation === 'horizontal' ? 'x' : 'y'
                },
                plugins
        )
        const [canScrollPrev, setCanScrollPrev] = React.useState(false)
        const [canScrollNext, setCanScrollNext] = React.useState(false)

        const onSelect = React.useCallback((emblaApi: CarouselApi) => {
                if (!emblaApi) return
                setCanScrollPrev(emblaApi.canScrollPrev())
                setCanScrollNext(emblaApi.canScrollNext())
        }, [])

        React.useEffect(() => {
                if (!api) return
                onSelect(api)
                api.on('reInit', onSelect)
                api.on('select', onSelect)
                return () => {
                        api.off('reInit', onSelect)
                        api.off('select', onSelect)
                }
        }, [api, onSelect])

        const scrollPrev = React.useCallback(() => api?.scrollPrev(), [api])
        const scrollNext = React.useCallback(() => api?.scrollNext(), [api])

        return (
                <CarouselContext.Provider
                        value={{
                                carouselRef,
                                api,
                                orientation,
                                scrollPrev,
                                scrollNext,
                                canScrollPrev,
                                canScrollNext
                        }}
                >
                        <div ref={ref} className={cn('relative', className)} {...props}>
                                {children}
                        </div>
                </CarouselContext.Provider>
        )
})
Carousel.displayName = 'Carousel'

const CarouselContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
        ({ className, ...props }, ref) => {
                const { carouselRef, orientation } = useCarouselContext()
                return (
                        <div ref={carouselRef} className='overflow-hidden'>
                                <div
                                        ref={ref}
                                        className={cn(
                                                'flex',
                                                orientation === 'horizontal'
                                                        ? '-ml-4'
                                                        : '-mt-4 flex-col',
                                                className
                                        )}
                                        {...props}
                                />
                        </div>
                )
        }
)
CarouselContent.displayName = 'CarouselContent'

const CarouselItem = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
        ({ className, ...props }, ref) => {
                const { orientation } = useCarouselContext()
                return (
                        <div
                                ref={ref}
                                className={cn(
                                        'min-w-0 shrink-0 grow-0 basis-full',
                                        orientation === 'horizontal' ? 'pl-4' : 'pt-4',
                                        className
                                )}
                                {...props}
                        />
                )
        }
)
CarouselItem.displayName = 'CarouselItem'

const CarouselPrevious = React.forwardRef<HTMLButtonElement, React.ComponentProps<typeof Button>>(
        ({ className, variant = 'outline', size = 'icon', ...props }, ref) => {
                const { orientation, scrollPrev, canScrollPrev } = useCarouselContext()
                return (
                        <Button
                                ref={ref}
                                variant={variant}
                                size={size}
                                className={cn(
                                        'absolute h-8 w-8 rounded-full',
                                        orientation === 'horizontal'
                                                ? 'left-2 top-1/2 -translate-y-1/2'
                                                : 'left-1/2 top-2 -translate-x-1/2 rotate-90',
                                        className
                                )}
                                disabled={!canScrollPrev}
                                onClick={scrollPrev}
                                {...props}
                        >
                                <ChevronLeft className='h-4 w-4' />
                                <span className='sr-only'>Previous slide</span>
                        </Button>
                )
        }
)
CarouselPrevious.displayName = 'CarouselPrevious'

const CarouselNext = React.forwardRef<HTMLButtonElement, React.ComponentProps<typeof Button>>(
        ({ className, variant = 'outline', size = 'icon', ...props }, ref) => {
                const { orientation, scrollNext, canScrollNext } = useCarouselContext()
                return (
                        <Button
                                ref={ref}
                                variant={variant}
                                size={size}
                                className={cn(
                                        'absolute h-8 w-8 rounded-full',
                                        orientation === 'horizontal'
                                                ? 'right-2 top-1/2 -translate-y-1/2'
                                                : 'left-1/2 bottom-2 -translate-x-1/2 rotate-90',
                                        className
                                )}
                                disabled={!canScrollNext}
                                onClick={scrollNext}
                                {...props}
                        >
                                <ChevronRight className='h-4 w-4' />
                                <span className='sr-only'>Next slide</span>
                        </Button>
                )
        }
)
CarouselNext.displayName = 'CarouselNext'

export { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious }
