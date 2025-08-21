'use client'

import React, { FC } from 'react'

import { HoverVideoCard } from '@/components/shared/HoverVideoCard/HoverVideoCard'
import { HaasGroteskText } from '@/components/ui/haas-grotesk-text'

import { useGsapFadeIn } from '@/hooks/animations/useGsapFadeIn'
import { useGsapFadeInStagger } from '@/hooks/animations/useGsapFadeInStagger'
import { useIsMobile } from '@/hooks/useIsMobile'

import { ourEquip } from '@/configs/db'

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

	const isMobile = useIsMobile()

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

			<div className='grid md:grid-cols-3 grid-cols-1 gap-5 mb-[50px] md:mb-[100px]'>
				{ourEquip.map(i => (
					<HoverVideoCard
						className={
							'h-[200px] stagger-card  opacity-0 invisible'
						}
						key={i.id}
						id={i.id}
						video={i.video}
						image={i.image}
						{...(isMobile ? { currentTime: 0.1 } : {})}
					/>
				))}
			</div>
		</div>
	)
}

export { OurEquip }
