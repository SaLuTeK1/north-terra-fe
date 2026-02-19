'use client'

import gsap from 'gsap'
import Image, { StaticImageData } from 'next/image'
import * as React from 'react'

import { projects } from '@/configs/db'
import { cn } from '@/lib/utils'

export interface ILocation {
	location: string
	images: string[] | StaticImageData[]
	url: string
}

type Props = {
	className?: string
	defaultActiveId?: string
}

const TAB_W = 100
const OPEN_W = 780

const ACTIVE_BG = 'rgba(118,158,236,0.2)'
const INACTIVE_BG = 'rgba(0,0,0,0)'

function getFirstImage(images: ILocation['images']) {
	if (!Array.isArray(images) || !images[0]) return null
	return images[0]
}

export const ProjectAccordion: React.FC<Props> = ({
	className,
	defaultActiveId
}) => {
	const firstId = projects?.[0]?.id
	const [activeId, setActiveId] = React.useState<string>(
		defaultActiveId ?? firstId
	)

	const panelsRef = React.useRef<Record<string, HTMLButtonElement | null>>({})
	const contentRef = React.useRef<Record<string, HTMLDivElement | null>>({})
	const imgWrapRef = React.useRef<Record<string, HTMLDivElement | null>>({})
	const isAnimating = React.useRef(false)
	const leftTabRef = React.useRef<Record<string, HTMLDivElement | null>>({})

	React.useLayoutEffect(() => {
		// виставляємо стартові ширини один раз
		projects.forEach(p => {
			const el = panelsRef.current[p.id]
			if (!el) return
			gsap.set(el, { width: p.id === activeId ? OPEN_W : TAB_W })
		})
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [])

	React.useLayoutEffect(() => {
		projects.forEach(p => {
			const tab = leftTabRef.current[p.id]
			if (!tab) return
			gsap.set(tab, {
				backgroundColor:
					p.id === activeId
						? 'rgba(118,158,236,0.2)'
						: 'rgba(0,0,0,0)'
			})
		})
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [])

	const animateTo = (nextId: string) => {
		if (isAnimating.current) return
		if (nextId === activeId) return

		const prevId = activeId
		const prevPanel = panelsRef.current[prevId]
		const nextPanel = panelsRef.current[nextId]

		const prevContent = contentRef.current[prevId]
		const nextContent = contentRef.current[nextId]

		const prevImgWrap = imgWrapRef.current[prevId]
		const nextImgWrap = imgWrapRef.current[nextId]

		const prevLeft = leftTabRef.current[prevId]
		const nextLeft = leftTabRef.current[nextId]

		if (!prevPanel || !nextPanel) {
			setActiveId(nextId)
			return
		}

		isAnimating.current = true

		// важливо: зробити nextContent видимим для анімації,
		// але pointerEvents вмикати після
		if (nextContent) {
			gsap.set(nextContent, { opacity: 0, y: 12, pointerEvents: 'none' })
		}

		const tl = gsap.timeline({
			defaults: { ease: 'power3.out' },
			onComplete: () => {
				setActiveId(nextId)
				// фінально підстрахуємось
				if (nextContent)
					gsap.set(nextContent, { pointerEvents: 'auto' })
				if (prevContent)
					gsap.set(prevContent, { pointerEvents: 'none' })
				isAnimating.current = false
			}
		})

		// 1) сховати попередній контент (швидко)
		if (prevContent) {
			tl.to(prevContent, { opacity: 0, y: -8, duration: 0.18 }, 0)
			tl.set(prevContent, { pointerEvents: 'none' }, 0)
		}

		// 2) width transition (головне шоу)
		tl.to(prevPanel, { width: TAB_W, duration: 0.55 }, 0)
		tl.to(nextPanel, { width: OPEN_W, duration: 0.55 }, 0)

		// 3) картинка: легкий scale + reveal
		if (nextImgWrap) {
			tl.fromTo(
				nextImgWrap,
				{ scale: 1.04 },
				{ scale: 1, duration: 0.6 },
				0.15
			)
		}
		if (prevImgWrap) {
			tl.to(prevImgWrap, { scale: 1.02, duration: 0.3 }, 0)
		}

		// 4) показати новий контент трохи після старту ширини
		if (nextContent) {
			tl.to(nextContent, { opacity: 1, y: 0, duration: 0.32 }, 0.18)
			tl.set(nextContent, { pointerEvents: 'auto' }, 0.35)
		}

		if (prevLeft)
			tl.to(prevLeft, { backgroundColor: INACTIVE_BG, duration: 0.35 }, 0)
		if (nextLeft)
			tl.to(
				nextLeft,
				{ backgroundColor: ACTIVE_BG, duration: 0.45 },
				0.05
			)
	}

	return (
		<div
			className={cn(
				'max-w-max-wrap w-wrap mx-auto px-4 md:px-0',
				className
			)}
		>
			<div className='mt-[50px] hidden md:flex h-[500px] overflow-hidden rounded-[16px] border border-black/10 bg-white'>
				{projects.map((p, index) => {
					const isActive = p.id === activeId
					const img = getFirstImage(p.area.images)

					return (
						<button
							key={p.id}
							ref={el => {
								panelsRef.current[p.id] = el
							}}
							type='button'
							onClick={() => animateTo(p.id)}
							aria-expanded={isActive}
							className={cn(
								'group relative cursor-pointer h-full shrink-0 text-left outline-none',
								'border-r border-black/10 last:border-r-0',
								'hover:bg-black/[0.02] focus-visible:ring-2 focus-visible:ring-black/30'
							)}
						>
							{/* Лівий таб */}
							<div
								ref={el => {
									leftTabRef.current[p.id] = el
								}}
								className={cn(
									'absolute inset-y-0 left-0 flex flex-col items-center justify-between p-4'
								)}
								style={{
									width: TAB_W,
									backgroundColor: 'transparent'
								}}
							>
								<span className='text-main-blue w-max font-grotesk text-[18px] lg:text-[40px]'>
									{String(index + 1).padStart(2, '0')}
								</span>

								<div className='relative flex items-end justify-center'>
									<span
										className={cn(
											'-rotate-90 font-grotesk whitespace-nowrap text-[14px] lg:text-[30px]',
											'translate-y-[-150px]',
											isActive
												? 'text-black'
												: 'text-black/70 group-hover:text-black'
										)}
									>
										{p.area.location}
									</span>
								</div>
							</div>

							{/* Контент */}
							<div
								ref={el => {
									contentRef.current[p.id] = el
								}}
								className={cn(
									'h-full w-full pl-[110px] lg:mt-1 pt-10 pb-5'
								)}
								style={{
									opacity: isActive ? 1 : 0,
									pointerEvents: isActive ? 'auto' : 'none'
								}}
							>
								<div className={'flex flex-col gap-6'}>
									<span className='font-grotesk text-[14px] lg:text-[40px] text-black'>
										{p.name}
									</span>

									<span className='font-grotesk text-[14px] lg:text-[22px] text-maingrey'>
										{p.showOfDescription}
									</span>
								</div>

								{img ? (
									<div
										ref={el => {
											imgWrapRef.current[p.id] = el
										}}
										className='mt-6 w-full max-w-[400px] overflow-hidden rounded-[5px] will-change-transform'
									>
										{typeof img === 'string' ? (
											<img
												src={img}
												alt={p.name}
												className='h-[302px] w-full object-cover'
												loading={
													index === 0
														? 'eager'
														: 'lazy'
												}
											/>
										) : (
											<Image
												src={img}
												alt={p.name}
												className='h-[302px] w-full object-cover'
												priority={index === 0}
											/>
										)}
									</div>
								) : null}
							</div>
						</button>
					)
				})}
			</div>

			<div className='mt-6 md:hidden'>{/* mobile accordion */}</div>
		</div>
	)
}
