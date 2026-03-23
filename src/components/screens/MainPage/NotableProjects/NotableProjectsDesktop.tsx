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

export default function NotableProjectsDesktop({
	projects
}: {
	projects: IProject[]
}) {
	const sectionRef = useRef<HTMLDivElement>(null)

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
						y: 0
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
	}, [projects.length])

	return (
		<div ref={sectionRef} className='relative hidden overflow-hidden lg:block lg:min-h-[860px]'>
			<div className='notable-projects-copy relative z-20 mx-auto flex max-w-[760px] flex-col items-center justify-center text-center lg:absolute lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2'>
				<h2 className='font-grotesk text-[38px] uppercase leading-[0.95] md:text-[55px]'>
					Notable Projects
				</h2>
				<p className='mt-3 max-w-[640px] text-[16px] leading-[1.2] text-[#4f4f4f] md:mt-4 md:text-[22px] md:leading-[1.15]'>
					Showcasing <span className='text-main-blue'>signature projects</span>{' '}
					delivered over time, reflecting our{' '}
					<span className='text-main-blue'>
						experience, technical discipline, and long-term partnerships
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

			<div className='pointer-events-none absolute inset-0'>
				{projects.map((project, index) => {
					const slot = DESKTOP_SLOTS[index]
					if (!slot) return null

					return (
						<Link
							key={project.id}
							href='/projects'
							className='notable-projects-card group pointer-events-auto absolute left-1/2 top-1/2 block rounded-[10px] shadow-[0_12px_30px_rgba(0,0,0,0.08)]'
							style={{ width: `${slot.width}px` }}
						>
							<div className='relative origin-center transition-transform duration-300 will-change-transform group-hover:scale-110'>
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
								<div
									className={cn(
										'absolute -right-[1px] -top-[1px] flex items-center justify-center rounded-[5px] bg-[#dfe8ff] p-[2px] text-main-blue'
									)}
								>
									<ArrowUpRight size={slot.iconSize} />
								</div>
							</div>
						</Link>
					)
				})}
			</div>
		</div>
	)
}
