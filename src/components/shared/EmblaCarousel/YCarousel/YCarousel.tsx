'use client'

import { EmblaOptionsType } from 'embla-carousel'
import useEmblaCarousel from 'embla-carousel-react'
import React from 'react'
import css from './YCarousel.module.css'
import { cn } from '@/lib/utils'

type YCarouselProps<T> = {
	slides: T[]
	options?: EmblaOptionsType
	renderSlide: (item: T) => React.ReactNode
	slideClassName?: string
}

const YCarousel = <T,>({
						   slides,
						   options,
						   renderSlide,
						   slideClassName
					   }: YCarouselProps<T>) => {
	const [emblaRef] = useEmblaCarousel({
		axis: 'y',
		...options
	})

	return (
		<div className={css.embla}>
			<div className={css.embla__viewport} ref={emblaRef}>
				<div className={cn(css.embla__container, slideClassName)}>
					{slides.map((item, index) => (
						<div className={cn(css.embla__slide, 'mt-4')} key={index}>
							{renderSlide(item)}
						</div>
					))}
				</div>
			</div>
		</div>
	)
}

export default YCarousel
