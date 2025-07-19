"use client"

import React from 'react'

import { InfoCard } from '@/components/shared/InfoCard/InfoCard'
import { HaasGroteskText } from '@/components/ui/haas-grotesk-text'

import { ourServices } from '@/configs/db'
import { useGsapFadeInStagger } from '@/hooks/animations/useGsapFadeInStagger'

const OurServices = () => {

	const containerRef = useGsapFadeInStagger('.info-card', {
		y: 100,
		duration: 1,
		stagger: 0.25,
		start: 'top 45%',
		end: 'bottom 30%'
	})

	return (
		<div
			ref={containerRef}
			className={
				'mx-4 max-w-max-wrap flex flex-col items-center mt-[50px] md:mt-[100px] md:w-wrap md:mx-auto'
			}
		>
			<HaasGroteskText
				className={'lg:text-[75px] text-[40px] text-center font-medium'}
			>
				Our Services
			</HaasGroteskText>
			<section className='mb-[50px] w-full lg:mb-[100px] mt-6 lg:mt-[50px]'>
				{/* Mobile слайдер */}
				<div className='md:hidden py-3.5 flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-pl-4'>
					{ourServices.map(service => (
						<div
							key={service.id}
							className='snap-start shrink-0 w-[55%]'
						>
							<InfoCard
								className='aspect-[224/307] h-[310px] shadow-main-tf'
								cardInfo={service}
							/>
						</div>
					))}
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
