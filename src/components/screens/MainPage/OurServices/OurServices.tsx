'use client'

import React from 'react'

import HCarousel from '@/components/shared/EmblaCarousel/HCarousel/HCarousel'
import { InfoCard } from '@/components/shared/InfoCard/InfoCard'
import { HaasGroteskText } from '@/components/ui/haas-grotesk-text'

import { useGsapFadeInStagger } from '@/hooks/animations/useGsapFadeInStagger'

import { ourServices } from '@/configs/db'

const OurServices = ({ noTitle }: { noTitle?: boolean }) => {
	const containerRef = useGsapFadeInStagger('.info-card', {
		y: 100,
		duration: 1,
		stagger: 0.25,
		start: `top ${noTitle ? '85%' : '45%'}`,
		end: 'bottom 30%'
	})

	return (
		<div
			ref={containerRef}
			className={
				'mx-4 max-w-max-wrap flex flex-col items-center my-[50px] md:my-[100px] md:w-wrap md:mx-auto'
			}
		>
			{!noTitle && (
				<HaasGroteskText
					className={
						'lg:text-[75px] text-[40px] text-center font-medium mb-6 md:mb-[50px]'
					}
				>
					Our Services
				</HaasGroteskText>
			)}
			<section className=' w-full'>
				{/* Mobile слайдер */}
				<div className='md:hidden py-3.5 flex gap-5'>
					<HCarousel
						slides={ourServices}
						options={{
							align: 'center'
						}}
						renderSlide={service => (
							<InfoCard
								className='aspect-[224/307] h-[310px] shadow-main-tf'
								cardInfo={service}
							/>
						)}
					/>
				</div>

				{/* Desktop grid */}
				<div className='hidden md:grid md:grid-cols-3 gap-5'>
					{ourServices.map(service => (
						<InfoCard
							key={service.id}
							className='w-full aspect-[380/489] info-card opacity-0 invisible'
							cardInfo={service}
						/>
					))}
				</div>
			</section>
		</div>
	)
}

export default OurServices
