'use client'

import Image from 'next/image'
import React from 'react'

import { HaasGroteskText } from '@/components/ui/haas-grotesk-text'

import { cardData } from '@/configs/db'

const OurCalculation = () => {
	// const containerRef = useGsapFadeInStagger('.info-card', {
	// 	y: 100,
	// 	duration: 1,
	// 	stagger: 0.25,
	// 	start: 'top 45%',
	// 	end: 'bottom 30%'
	// })

	return (
		<div
			// ref={containerRef}
			className=' mt-[100px] w-full md:w-wrap px-4 md:px-0 max-w-max-wrap md:mx-auto flex flex-col gap-[75px]'
		>
			<div className='grid grid-cols-2 gap-5'>
				<div></div>
				<div className='flex flex-col gap-2'>
					<HaasGroteskText className='text-[55px]'>
						ABOUT NORTH TERRA
					</HaasGroteskText>
					<HaasGroteskText className='text-[22px]'>
						Delivering site-ready solutions with 30+ years of
						experience, supporting commercial, industrial, and
						residential projeяcts across Toronto and the GTA with
						reliable execution.
					</HaasGroteskText>
				</div>
			</div>

			<div className='grid grid-cols-2 gap-5'>
				<div className='relative'>
					<Image
						src='/images/home.png'
						alt='Our Calculation'
						className='rounded-10'
						fill
						style={{ objectFit: 'cover' }}
					/>
				</div>
				<div className='grid grid-cols-2'>
					{cardData.map(item => (
						<div
							key={item.id}
							className='flex flex-col items-center justify-center gap-2.5 aspect-square border hover:bg-light-main-blue transition-all duration-200 border-[#d8d8d8] rounded-[10px] p-4'
						>
							<HaasGroteskText className='text-[55px]'>
								{item.title}
							</HaasGroteskText>
							<HaasGroteskText className='text-[22px]'>
								{item.description}
							</HaasGroteskText>
						</div>
					))}
				</div>
			</div>
		</div>
	)
}

export default OurCalculation
