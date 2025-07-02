import React from 'react'

import { InfoCard } from '@/components/shared/InfoCard/InfoCard'

import { cardData } from '@/configs/db'

const OurCalculation = () => {
	return (
		<div className='mt-[100px] mx-4 grid grid-cols-1 grid-rows-5 lg:grid-cols-6 lg:grid-rows-2 gap-5 max-w-max-wrap lg:mx-auto'>
			{/* Верхні дві картки — 50/50 (3 з 6 колонок кожна) */}
			<InfoCard cardInfo={cardData[0]} className='lg:col-span-3' />
			<InfoCard cardInfo={cardData[2]} className='lg:col-span-3' />

			{/* Нижні три картки — по 1/3 (2 з 6 колонок кожна) */}
			<InfoCard cardInfo={cardData[1]} className='lg:col-span-2' />
			<InfoCard cardInfo={cardData[3]} className='lg:col-span-2' />
			<InfoCard cardInfo={cardData[4]} className='lg:col-span-2' />
		</div>
	)
}

export default OurCalculation
