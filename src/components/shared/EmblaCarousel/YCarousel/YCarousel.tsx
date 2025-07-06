'use client'

import { EmblaOptionsType } from 'embla-carousel'
import useEmblaCarousel from 'embla-carousel-react'
import React from 'react'
import css from './YCarousel.module.css'
import { cn } from '@/lib/utils' // стилі — дивись нижче

interface ICard {
	id: string
	title: string
	description: string
	bg?: string
}

type YCarouselProps = {
	slides: ICard[]
	options?: EmblaOptionsType
	renderSlide?: (item: ICard) => React.ReactNode
}

const YCarousel: React.FC<YCarouselProps> = ({
												 slides,
												 options,
												 renderSlide
											 }) => {
	const [emblaRef] = useEmblaCarousel({
		axis: 'y',
		...options
	})

	return (
		<div className={css.embla}>
			<div className={css.embla__viewport}  ref={emblaRef}>
				<div className={css.embla__container}>
					{slides.map(item => (
						<div className={cn(css.embla__slide, 'mt-4')} key={item.id}>
							{renderSlide ? (
								renderSlide(item)
							) : null}
						</div>
					))}
				</div>
			</div>
		</div>
	)
}

export default YCarousel
