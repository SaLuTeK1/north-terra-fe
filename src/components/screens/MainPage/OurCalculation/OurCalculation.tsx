import React from 'react'

import { InfoCard } from '@/components/shared/InfoCard/InfoCard'

import { cardData } from '@/configs/db'

const OurCalculation = () => {
	return (
		<div className='grid grid-cols-6 gap-5 max-w-6xl mx-auto'>
			{/* Верхні дві картки — 50/50 (3 з 6 колонок кожна) */}
			<InfoCard cardInfo={cardData[0]} className='col-span-3' />
			<InfoCard cardInfo={cardData[1]} className='col-span-3' />

			{/* Нижні три картки — по 1/3 (2 з 6 колонок кожна) */}
			<InfoCard cardInfo={cardData[2]} className='col-span-2' />
			<InfoCard cardInfo={cardData[3]} className='col-span-2' />
			<InfoCard cardInfo={cardData[4]} className='col-span-2' />
		</div>
	)
}

export default OurCalculation
