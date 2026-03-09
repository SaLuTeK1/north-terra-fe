'use client'

import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import React, { useEffect, useRef, useState } from 'react'

import { cn } from '@/lib/utils'
import { IProject } from '@/shared/interfaces/project.interface'

const INDICATOR_SLOTS = [-2, -1, 0, 1, 2]

export default function NotableProjectsMobile({
	projects
}: {
	projects: IProject[]
}) {
	const touchStartXRef = useRef<number | null>(null)
	const [activeIndex, setActiveIndex] = useState(0)
	const [isIndicatorAnimating, setIsIndicatorAnimating] = useState(false)
	const projectsCount = projects.length

	const goToSlide = (direction: 1 | -1) => {
		if (projectsCount === 0) return
		setActiveIndex(prev => {
			const next = prev + direction
			return (next + projectsCount) % projectsCount
		})
	}

	useEffect(() => {
		if (projectsCount === 0) {
			setActiveIndex(0)
			return
		}

		setActiveIndex(prev => prev % projectsCount)
	}, [projectsCount])

	useEffect(() => {
		if (projectsCount < 2) return
		setIsIndicatorAnimating(true)
		const timeout = window.setTimeout(
			() => setIsIndicatorAnimating(false),
			180
		)
		return () => window.clearTimeout(timeout)
	}, [activeIndex, projectsCount])

	return (
		<div className='lg:hidden'>
			<div className='relative z-20 mx-auto flex max-w-[760px] flex-col justify-center '>
				<h2 className='font-grotesk text-[38px] uppercase leading-[0.95] md:text-[55px]'>
					Notable Projects
				</h2>
				<p className='mt-3 pr-15 max-w-[640px] text-[16px] leading-[1.2] text-[#4f4f4f] md:mt-4 md:text-[22px] md:leading-[1.15]'>
					Showcasing{' '}
					<span className='text-main-blue'>signature projects</span>{' '}
					delivered over time, reflecting our{' '}
					<span className='text-main-blue'>
						experience, technical discipline, and long-term
						partnerships
					</span>{' '}
					across complex developments
				</p>
			</div>

			{projectsCount > 0 && (
				<>
					<div
						className='relative mt-8 aspect-[460/215] overflow-clip'
						onTouchStart={event => {
							touchStartXRef.current =
								event.touches[0]?.clientX ?? null
						}}
						onTouchEnd={event => {
							if (touchStartXRef.current === null) return
							const touchEndX = event.changedTouches[0]?.clientX
							if (typeof touchEndX !== 'number') return

							const deltaX = touchEndX - touchStartXRef.current
							touchStartXRef.current = null

							if (Math.abs(deltaX) < 36) return
							goToSlide(deltaX < 0 ? 1 : -1)
						}}
					>
						{projects.map((project, index) => {
							const nextIndex = (activeIndex + 1) % projectsCount
							const prevIndex =
								(activeIndex - 1 + projectsCount) %
								projectsCount
							const isActive = index === activeIndex
							const isPrev =
								index === prevIndex && projectsCount > 1
							const isNext =
								index === nextIndex && projectsCount > 1
							const isVisible = isActive || isPrev || isNext

							return (
								<button
									key={project.id}
									type='button'
									onClick={() => setActiveIndex(index)}
									aria-label={`Show project ${project.name + 1}`}
									className={cn(
										'absolute pb-5 top-0 overflow-hidden rounded-[14px] text-left transition-all duration-300 ease-out',
										isVisible
											? 'pointer-events-auto'
											: 'pointer-events-none opacity-0'
									)}
									style={{
										left: isActive
											? '50%'
											: isPrev
												? '0%'
												: '100%',
										width: isActive ? '60%' : '50%',
										transform: isActive
											? 'translateX(-50%) scale(1)'
											: isPrev
												? 'translateX(-60%) scale(0.92)'
												: 'translateX(-40%) scale(0.92)',
										top: isActive ? '0px' : '22px',
										zIndex: isActive ? 20 : 10,
										filter: isActive
											? 'brightness(1)'
											: 'brightness(0.6)',
										opacity: isVisible ? 1 : 0
									}}
								>
									<div className='relative aspect-[240/180] overflow-hidden rounded-[14px]'>
										<Image
											src={project.area.images[1]}
											alt={project.title || project.name}
											fill
											className='object-cover'
										/>
									</div>

									<div
										className={cn(
											'absolute right-0 flex items-end',
											isActive
												? 'justify-between left-0 bottom-[1.35rem] '
												: 'justify-between -left-[10%] bottom-[1.1rem] w-full gap-[3%]'
										)}
										style={{
											transform: isActive ? '' : 'scale(0.8)'
										}}
									>

											<div
												className={cn('flex aspect-square shrink-0 items-center justify-center rounded-[10px] bg-[#4a7ee3] text-white',
												isActive ? 'w-[17%]' : 'w-[19%]')}
												aria-hidden='true'
											>
												<ArrowUpRight className={'size-[60%]'} />
											</div>


										<div
											className={cn(
												'w-[81%] rounded-b-[6px] px-3 py-3 text-white backdrop-blur-[2px]',
												isActive
													? 'bg-black/25'
													: ''
											)}
										>
											<p
												className={cn(
													'truncate leading-none',
													isActive
														? 'text-[18px] leading-[21px]'
														: 'max-w-[110px] text-[11px] sm:text-[12px]'
												)}
											>
												{project.name}
											</p>
										</div>
									</div>
								</button>
							)
						})}
					</div>

					<div className='mt-5 flex items-center justify-center gap-4'>
						<button
							type='button'
							onClick={() => goToSlide(-1)}
							aria-label='Previous project'
							className='flex size-8 items-center justify-center rounded-full bg-[#4a7ee3] text-white disabled:opacity-40'
							disabled={projectsCount < 2}
						>
							<ArrowLeft size={18} />
						</button>

						<div
							className={cn(
								'px-2 py-[5px] transition-transform duration-200',
								isIndicatorAnimating
									? 'scale-[0.96]'
									: 'scale-100'
							)}
						>
							<div className='flex items-center gap-[6px]'>
								{INDICATOR_SLOTS.map(offset => {
									const distance = Math.abs(offset)
									const isCenter = distance === 0

									return (
										<span
											key={`${activeIndex}-${offset}`}
											className={cn(
												'block rounded-[5px] transition-all duration-300 ease-out',
												isCenter
													? 'h-5 w-[60px] bg-[#4a7ee3]'
													: distance === 1
														? 'h-5 w-5 bg-[#D5DAD9]'
														: 'h-5 w-5 bg-[#D5DAD9]/70'
											)}
										/>
									)
								})}
							</div>
						</div>

						<button
							type='button'
							onClick={() => goToSlide(1)}
							aria-label='Next project'
							className='flex size-8 items-center justify-center rounded-full bg-[#4a7ee3] text-white disabled:opacity-40'
							disabled={projectsCount < 2}
						>
							<ArrowRight size={18} />
						</button>
					</div>
				</>
			)}
		</div>
	)
}
