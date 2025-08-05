'use client'

import { EmblaOptionsType } from 'embla-carousel'
import useEmblaCarousel from 'embla-carousel-react'
import React from 'react'
import { cn } from '@/lib/utils'

type HCarouselProps<T> = {
	slides: T[]
	options?: EmblaOptionsType
	renderSlide: (item: T) => React.ReactNode
	slideClassName?: string
}

const HCarousel = <T,>({
						   slides,
						   options,
						   renderSlide,
						   slideClassName
					   }: HCarouselProps<T>) => {
	const [emblaRef] = useEmblaCarousel({
		loop: true, // Infinite loop enabled
		dragFree: false,
		...options
	})

	return (
		<div className='overflow-hidden py-6' ref={emblaRef}>
			<div className={cn('flex', slideClassName)}>
				{slides.map((item, index) => (
					<div className='flex-[0_0_55%] shrink-0 snap-start px-2' key={index}>
						{renderSlide(item)}
					</div>
				))}
			</div>
		</div>
	)
}

export default HCarousel
