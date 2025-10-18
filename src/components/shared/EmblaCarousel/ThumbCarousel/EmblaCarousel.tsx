'use client'

import { EmblaOptionsType } from 'embla-carousel'
import useEmblaCarousel from 'embla-carousel-react'
import React, { ReactNode, useCallback, useEffect, useState } from 'react'

import { IProject } from '@/shared/interfaces/project.interface'

type EmblaCarouselProps = {
	slides: IProject[]
	options?: EmblaOptionsType
	renderThumb: (
		item: IProject,
		active: boolean,
		index: number,
		onClick: () => void
	) => ReactNode
	renderSlide: (item: IProject, index: number) => ReactNode
}

const EmblaCarousel: React.FC<EmblaCarouselProps> = ({
	slides,
	options,
	renderThumb,
	renderSlide
}) => {
	const [selectedIndex, setSelectedIndex] = useState(0)
	const [emblaMainRef, emblaMainApi] = useEmblaCarousel(options)
	const [emblaThumbsRef, emblaThumbsApi] = useEmblaCarousel({
		containScroll: 'keepSnaps',
		dragFree: true
	})

	const onThumbClick = useCallback(
		(index: number) => {
			if (!emblaMainApi || !emblaThumbsApi) return
			emblaMainApi.scrollTo(index)
		},
		[emblaMainApi, emblaThumbsApi]
	)

	const onSelect = useCallback(() => {
		if (!emblaMainApi || !emblaThumbsApi) return
		const snap = emblaMainApi.selectedScrollSnap()
		setSelectedIndex(snap)
		emblaThumbsApi.scrollTo(snap)
	}, [emblaMainApi, emblaThumbsApi])

	useEffect(() => {
		if (!emblaMainApi) return
		onSelect()
		emblaMainApi.on('select', onSelect).on('reInit', onSelect)
	}, [emblaMainApi, onSelect])

	return (
		<div className='flex flex-col gap-5'>
			<div className='overflow-hidden' ref={emblaThumbsRef}>
				<div className='flex gap-3'>
					{slides.map((item, index) =>
						renderThumb(item, index === selectedIndex, index, () =>
							onThumbClick(index)
						)
					)}
				</div>
			</div>

			<div className='overflow-hidden' ref={emblaMainRef}>
				<div className='flex'>
					{slides.map((item, index) => (
						<div
							className='min-w-full pl-4 first:pl-0'
							key={item.id}
						>
							{renderSlide(item, index)}
						</div>
					))}
				</div>
			</div>
		</div>
	)
}

export default EmblaCarousel
