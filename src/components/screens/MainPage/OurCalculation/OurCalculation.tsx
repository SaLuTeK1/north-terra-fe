'use client'

import React from 'react'

import { InfoCard } from '@/components/shared/InfoCard/InfoCard'

import { useGsapFadeInStagger } from '@/hooks/animations/useGsapFadeInStagger'

import { cardData } from '@/configs/db'

const OurCalculation = () => {
	const containerRef = useGsapFadeInStagger('.info-card', {
		y: 100,
		duration: 1,
		stagger: 0.25,
		start: 'top 45%',
		end: 'bottom 30%'
	})

	return (
		<>
			<div
				ref={containerRef}
				className=' mt-[100px] w-full md:w-wrap px-4 md:px-0 grid grid-cols-1 grid-rows-5 md:grid-cols-6 md:grid-rows-2 gap-5 max-w-max-wrap md:mx-auto'
			>
				{/* Верхні дві картки — 50/50 (3 з 6 колонок кожна) */}
				<InfoCard
					cardInfo={cardData[0]}
					className='md:col-span-3 info-card opacity-0 invisible'
				/>
				<InfoCard
					cardInfo={cardData[2]}
					className='md:col-span-3 info-card opacity-0 invisible'
				/>

				{/* Нижні три картки — по 1/3 (2 з 6 колонок кожна) */}
				<InfoCard
					cardInfo={cardData[1]}
					className='md:col-span-2 info-card opacity-0 invisible'
				/>
				<InfoCard
					cardInfo={cardData[3]}
					className='md:col-span-2 info-card opacity-0 invisible'
				/>
				<InfoCard
					cardInfo={cardData[4]}
					className='md:col-span-2 info-card opacity-0 invisible'
				/>
			</div>
		</>
	)
}

export default OurCalculation
