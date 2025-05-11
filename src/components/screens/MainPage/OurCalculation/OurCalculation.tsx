import React from 'react'

import { InfoCard } from '@/components/shared/InfoCard/InfoCard'

import { cardData } from '@/configs/db'

const OurCalculation = () => {
	return (
		<div className='grid grid-cols-3 grid-rows-2 gap-x-5 gap-y-5 wrap mx-auto'>
			<InfoCard
				cardInfo={cardData[0]}
				isBig
				className='col-start-1 col-end-3 row-start-1 row-end-2'
			/>
			<InfoCard
				cardInfo={cardData[1]}
				className='col-start-3 col-end-4 row-start-1 row-end-2'
			/>
			<InfoCard
				cardInfo={cardData[2]}
				className='col-start-1 col-end-2 row-start-2 row-end-3'
			/>
			<InfoCard
				cardInfo={cardData[3]}
				className='col-start-2 col-end-3 row-start-2 row-end-3'
			/>
			<InfoCard
				cardInfo={cardData[4]}
				className='col-start-3 col-end-4 row-start-2 row-end-3'
			/>
		</div>
	)
}

export default OurCalculation
