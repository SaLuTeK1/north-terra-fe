import React from 'react'

import { InfoCard } from '@/components/shared/InfoCard/InfoCard'

import { cardData } from '@/configs/db'

const OurCalculation = () => {
	return (
		<div className='mt-[100px] mx-4 grid grid-cols-1 grid-rows-5 md:grid-cols-6 gap-5 max-w-6xl md:mx-auto'>
			{/* Верхні дві картки — 50/50 (3 з 6 колонок кожна) */}
			<InfoCard cardInfo={cardData[0]} className='md:col-span-3' />
			<InfoCard cardInfo={cardData[1]} className='md:col-span-3' />

			{/* Нижні три картки — по 1/3 (2 з 6 колонок кожна) */}
			<InfoCard cardInfo={cardData[2]} className='md:col-span-2' />
			<InfoCard cardInfo={cardData[3]} className='md:col-span-2' />
			<InfoCard cardInfo={cardData[4]} className='md:col-span-2' />
		</div>
	)
}

export default OurCalculation
