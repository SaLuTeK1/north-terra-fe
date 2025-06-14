'use client'

import gsap from 'gsap'
import { FC, useLayoutEffect, useRef } from 'react'

import { Card } from '@/components/ui/card'

import { ArrowIcon } from '@/assets/icons/ArrowIcon'

import { IAccordion } from '@/shared/interfaces/info.card.interface'

interface IProps {
	isActive?: boolean
	item: IAccordion
	onToggle: () => void
}

const CustomAccordion: FC<IProps> = ({ isActive, item, onToggle }) => {
	const { name, id, description } = item
	const contentRef = useRef<HTMLDivElement>(null)
	const arrowRef = useRef<SVGSVGElement>(null) // <--- додаємо реф для стрілки

	useLayoutEffect(() => {
		if (!contentRef.current || !arrowRef.current) return

		const el = contentRef.current
		const arrow = arrowRef.current

		if (isActive) {
			// контент
			gsap.set(el, { height: 'auto', opacity: 1, paddingTop: 12 })
			const height = el.scrollHeight

			gsap.fromTo(
				el,
				{ height: 0, opacity: 0, paddingTop: 0 },
				{
					height,
					opacity: 1,
					paddingTop: 12,
					duration: 0.4,
					ease: 'power2.out',
					clearProps: 'height'
				}
			)

			gsap.to(arrow, {
				rotate: -45,
				duration: 0.3,
				ease: 'power2.out'
			})
		} else {
			gsap.to(el, {
				height: 0,
				opacity: 0,
				paddingTop: 0,
				duration: 0.3,
				ease: 'power2.in'
			})

			gsap.to(arrow, {
				rotate: 0,
				duration: 0.3,
				ease: 'power2.in'
			})
		}
	}, [isActive])

	return (
		<Card className='p-5 rounded-10 cursor-pointer' onClick={onToggle}>
			<div className='flex flex-row items-center justify-between'>
				<div className='flex flex-row items-center gap-4'>
					<span className='gradient-text font-inter font-medium text-[20px]'>
						#{id}
					</span>
					<span className='font-inter font-medium text-[22px]'>
						{name}
					</span>
				</div>

				<ArrowIcon color={'#1E458A'} ref={arrowRef} />
			</div>

			<div
				ref={contentRef}
				style={{ overflow: 'hidden', height: 0, opacity: 0 }}
			>
				<p className='font-inter font-medium text-[16px] text-maingrey'>
					{description}
				</p>
			</div>
		</Card>
	)
}

export { CustomAccordion }
