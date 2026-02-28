'use client'

import gsap from 'gsap'
import Image from 'next/image'
import React, { FC, useLayoutEffect, useRef } from 'react'

import { cn } from '@/lib/utils'

interface IProps {
	url: string
	objectPosition?: string
	text?: string
	type?: string
	withFilters?: boolean
	filters?: string[]
	activeFilter?: string
	onFilterChange?: (filter: string) => void
}

const HeaderImage: FC<IProps> = ({
	url,
	objectPosition,
	text,
	type,
	withFilters,
	filters = ['all', 'industrial', 'commercial', 'civil'],
	activeFilter = 'all',
	onFilterChange
}: IProps) => {
	const rootRef = useRef<HTMLDivElement | null>(null)
	const textRef = useRef<HTMLSpanElement | null>(null)
	const typeRef = useRef<HTMLSpanElement | null>(null)
	const filtersWrapRef = useRef<HTMLDivElement | null>(null)

	useLayoutEffect(() => {
		if (!rootRef.current) return

		// reduced motion
		if (typeof window !== 'undefined') {
			const reduce = window.matchMedia(
				'(prefers-reduced-motion: reduce)'
			).matches
			if (reduce) return
		}

		const ctx = gsap.context(() => {
			const textEl = textRef.current
			const typeEl = typeRef.current
			const filtersWrap = filtersWrapRef.current
			const filterBtns = filtersWrap
				? Array.from(filtersWrap.querySelectorAll('button'))
				: []

			// нічого анімувати
			if (!textEl && !typeEl && filterBtns.length === 0) return

			// init states
			if (textEl) gsap.set(textEl, { autoAlpha: 0, y: 22 })
			if (typeEl) gsap.set(typeEl, { autoAlpha: 0, y: 18 })
			if (filterBtns.length) gsap.set(filterBtns, { autoAlpha: 0, y: 16 })

			const tl = gsap.timeline({
				delay: 0.1,
				defaults: { ease: 'power3.out' }
			})

			// 1) TEXT
			if (textEl) {
				tl.to(textEl, { autoAlpha: 1, y: 0, duration: 0.8 })
			}

			// 2) TYPE
			if (typeEl) {
				tl.to(
					typeEl,
					{ autoAlpha: 1, y: 0, duration: 0.6 },
					textEl ? '-=0.25' : 0
				)
			}

			// 3) FILTERS (stagger)
			if (filterBtns.length) {
				tl.to(
					filterBtns,
					{
						autoAlpha: 1,
						y: 0,
						duration: 0.45,
						stagger: 0.08
					},
					'>-0.15'
				)
			}
		}, rootRef)

		return () => ctx.revert()
	}, [text, type, withFilters, filters.length]) // перезапуск, якщо міняються умови

	return (
		<div
			ref={rootRef}
			className={cn(
				'relative min-h-[240px] md:min-h-[320px] w-full pt-[150px] md:pt-[210px] pb-20 md:pb-[130px]',
				type && 'pb-8',
				withFilters && 'pb-8'
			)}
		>
			<Image
				src={url}
				alt={'header image'}
				fill
				style={{
					objectFit: 'cover',
					objectPosition: objectPosition || 'center 20%'
				}}
			/>
			<div className='absolute inset-0 bg-black/20 z-[1]' />

			<div
				className={cn(
					'h-full relative z-20 flex flex-col items-center justify-center gap-5 px-4 text-center',
					type ? 'justify-end pb-8' : ''
				)}
			>
				{text && (
					<span
						ref={textRef}
						className='font-medium text-white text-[32px] leading-tight md:text-[70px] md:leading-[84px] max-w-[calc(100vw-32px)]'
					>
						{text}
					</span>
				)}

				{type && (
					<span
						ref={typeRef}
						className='uppercase text-white text-[14px] leading-[16px] md:text-[22px] md:leading-[25px] py-3.5 px-[15px] bg-main-blue rounded-10 border-2 border-grey'
					>
						{type}
					</span>
				)}

				{withFilters && (
					<div
						ref={filtersWrapRef}
						className='flex flex-wrap items-center justify-center gap-4'
					>
						{filters.map(filter => (
							<button
								type='button'
								onClick={() => onFilterChange?.(filter)}
								className={cn(
									'uppercase cursor-pointer text-white text-[14px] leading-[16px] md:text-[22px] md:leading-[25px] py-3.5 px-[15px] rounded-10 border-2 border-grey transition-colors',
									activeFilter === filter
										? 'bg-main-blue'
										: 'bg-[#CED4DA]/40 hover:bg-[#CED4DA]/55'
								)}
								key={filter}
							>
								{filter}
							</button>
						))}
					</div>
				)}
			</div>
		</div>
	)
}

export { HeaderImage }
