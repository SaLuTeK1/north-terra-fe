'use client'

import React, { useLayoutEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import { Button } from '@/components/ui/button'

import { IProject } from '@/shared/interfaces/project.interface'
import { cn } from '@/lib/utils'

gsap.registerPlugin(ScrollTrigger)

type ProjectSlot = {
	x: number
	y: number
	width: number
	iconSize: number
	aspect: string
}

const DESKTOP_SLOTS: ProjectSlot[] = [
	{ x: -630, y: -405, width: 162, aspect: 'aspect-[162/130]', iconSize: 17 },
	{ x: -400, y: -335, width: 217, aspect: 'aspect-[217/200]', iconSize: 32 },
	{ x: 0, y: -365, width: 203, aspect: 'aspect-[203/140]', iconSize: 26 },
	{ x: 340, y: -270, width: 268, aspect: 'aspect-[268/155]', iconSize: 27 },
	{ x: -615, y: -70, width: 270, aspect: 'aspect-[270/202]', iconSize: 32 },
	{ x: 460, y: -50, width: 154, aspect: 'aspect-[154/110]', iconSize: 18 },
	{ x: 305, y: 140, width: 239, aspect: 'aspect-[239/180]', iconSize: 30 },
	{ x: -380, y: 200, width: 184, aspect: 'aspect-[184/139]', iconSize: 26 },
	{ x: -105, y: 190, width: 264, aspect: 'aspect-[264/200]', iconSize: 32 }
]

export default function NotableProjects({
	projects
}: {
	projects?: IProject[]
}) {
	const sectionRef = useRef<HTMLDivElement>(null)
	const projectsToShow = (projects ?? []).slice(0, 9)

	useLayoutEffect(() => {
		if (!sectionRef.current) return

		const desktopOnly = window.matchMedia('(min-width: 1024px)')
		if (!desktopOnly.matches) return

		const ctx = gsap.context(() => {
			const titleBlock = sectionRef.current?.querySelector(
				'.notable-projects-copy'
			)
			const cards = gsap.utils.toArray(
				'.notable-projects-card'
			) as HTMLElement[]

			if (!titleBlock && cards.length === 0) return

			const tl = gsap.timeline({
				scrollTrigger: {
					trigger: sectionRef.current,
					start: 'top 75%',
					toggleActions: 'play none none none'
				}
			})

			if (titleBlock) {
				tl.fromTo(
					titleBlock,
					{ autoAlpha: 0, y: 20 },
					{
						autoAlpha: 1,
						y: 0,
						duration: 0.6,
						ease: 'power3.out'
					}
				)
			}

			cards.forEach((card, index) => {
				const slot = DESKTOP_SLOTS[index]
				if (!slot) return

				tl.fromTo(
					card,
					{
						autoAlpha: 0,
						scale: 0.55,
						x: 0,
						y: 0,
					},
					{
						autoAlpha: 1,
						scale: 1,
						x: slot.x,
						y: slot.y,
						duration: 0.45,
						ease: 'power3.out'
					},
					titleBlock ? '-=0.35' : 0
				)
			})
		}, sectionRef)

		return () => ctx.revert()
	}, [projectsToShow.length])

	return (
		<section
			ref={sectionRef}
			className='mx-4 md:mx-auto my-[50px] md:my-[100px] max-w-[1380px]'
		>
			<div className='relative overflow-hidden md:min-h-[860px] '>
				<div className='notable-projects-copy relative z-20 mx-auto flex max-w-[760px] flex-col items-center justify-center text-center md:absolute md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2'>
					<h2 className='font-grotesk text-[38px] uppercase leading-[0.95] md:text-[55px]'>
						Notable Projects
					</h2>
					<p className='mt-3 max-w-[640px] text-[16px] leading-[1.2] text-[#4f4f4f] md:mt-4 md:text-[22px] md:leading-[1.15]'>
						Showcasing{' '}
						<span className='text-main-blue'>
							signature projects
						</span>{' '}
						delivered over time, reflecting our{' '}
						<span className='text-main-blue'>
							experience, technical discipline, and long-term
							partnerships
						</span>{' '}
						across complex developments
					</p>
					<Button
						asChild
						size='none'
						className='mt-4 h-auto rounded-[10px] px-6 py-2 leading-[25px] md:mt-5'
					>
						<Link href='/projects'>SHOW ALL</Link>
					</Button>
				</div>

				<div className='mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:hidden'>
					{projectsToShow.map(project => (
						<Link
							key={project.id}
							href={`/projects/${project.id}`}
							className='group relative block overflow-hidden bg-white/50 p-1'
						>
							<div className='relative aspect-[16/10] overflow-hidden rounded-[8px]'>
								<Image
									src={project.area.images[0]}
									alt={project.title || project.name}
									fill
									className='object-cover transition-transform duration-500 group-hover:scale-[1.03]'
								/>
							</div>
							<div className='absolute right-3 top-3 flex size-8 items-center justify-center rounded-[6px] bg-[#dfe8ff] text-main-blue'>
								<ArrowUpRight size={16} />
							</div>
						</Link>
					))}
				</div>

				<div className='pointer-events-none absolute inset-0 hidden md:block'>
					{projectsToShow.map((project, index) => {
						const slot = DESKTOP_SLOTS[index]
						if (!slot) return null

						return (
							<Link
								key={project.id}
								href={`/projects/${project.id}`}
								className='notable-projects-card pointer-events-auto absolute left-1/2 top-1/2 block rounded-[10px] shadow-[0_12px_30px_rgba(0,0,0,0.08)]'
								style={{ width: `${slot.width}px` }}
							>
								<div
									className={`relative overflow-hidden rounded-[8px] ${slot.aspect}`}
								>
									<Image
										src={project.area.images[0]}
										alt={project.title || project.name}
										fill
										className='object-cover'
									/>
								</div>
								<div className={cn('absolute -right-[1px] -top-[1px] flex items-center justify-center rounded-[5px] bg-[#dfe8ff] text-main-blue',
									`p-[2px]`
								)}>
									<ArrowUpRight size={slot.iconSize} />
								</div>
							</Link>
						)
					})}
				</div>
			</div>
		</section>
	)
}
