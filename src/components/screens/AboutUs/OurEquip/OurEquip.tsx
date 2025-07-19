'use client'

import React, { FC } from 'react'

import YCarousel from '@/components/shared/EmblaCarousel/YCarousel/YCarousel'
import { HoverVideoCard } from '@/components/shared/HoverVideoCard/HoverVideoCard'
import { HaasGroteskText } from '@/components/ui/haas-grotesk-text'

import { useGsapFadeIn } from '@/hooks/animations/useGsapFadeIn'
import { useGsapFadeInStagger } from '@/hooks/animations/useGsapFadeInStagger'

import { ourEquip } from '@/configs/db'
import { IEquipment } from '@/shared/interfaces/equipments.interface'

const OurEquip: FC = () => {
	const containerRef = useGsapFadeInStagger('.stagger-card', {
		y: 100,
		duration: 1,
		stagger: 0.25,
		start: 'top 45%',
		end: 'bottom 30%'
	})

	const blockRef = useGsapFadeIn({
		y: -100,
		duration: 1.2,
		start: 'top 45%',
		end: 'bottom 30%'
	})

	return (
		<div
			ref={containerRef}
			className='max-w-max-wrap md:w-wrap md:mx-auto mx-4'
		>
			<span ref={blockRef} className='flex flex-col items-center gap-5'>
				<HaasGroteskText className='lg:text-[75px] text-[40px] font-medium text-center'>
					Our Equipment
				</HaasGroteskText>
				<span className='font-inter text-center w-full lg:w-[72%] font-medium text-maingrey text-[22px] mb-[50px]'>
					We operate with industry-leading machinery and
					software&#39;s to support accuracy and efficiency at every
					stage.
				</span>
			</span>

			<div className='hidden md:grid md:grid-cols-3 grid-cols-1 md:grid-rows-2 gap-5 mb-[50px] md:mb-[100px]'>
				{ourEquip.map(i => (
					<HoverVideoCard
						className={
							'h-[200px] stagger-card  opacity-0 invisible'
						}
						key={i.id}
						id={i.id}
						video={i.video}
					/>
				))}
			</div>
			<div className={'md:hidden mt-[25px] mb-[70px]'}>
				<YCarousel<IEquipment>
					slides={ourEquip}
					slideClassName={'h-[240px]'}
					renderSlide={e => (
						<div className={'p-4'}>
							<HoverVideoCard
								className={'h-[200px]'}
								key={e.id}
								id={e.id}
								video={e.video}
							/>
						</div>
					)}
				/>
			</div>
		</div>
	)
}

export { OurEquip }
