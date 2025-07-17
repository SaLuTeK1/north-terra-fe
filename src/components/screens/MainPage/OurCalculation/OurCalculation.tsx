'use client'

import React from 'react'

import YCarousel from '@/components/shared/EmblaCarousel/YCarousel/YCarousel'
import { InfoCard } from '@/components/shared/InfoCard/InfoCard'

import { cardData } from '@/configs/db'
import { ICard } from '@/shared/interfaces/info.card.interface'

const OurCalculation = () => {
	return (
		<>
			<div className='hidden mt-[100px] w-wrap mx-4 md:grid grid-cols-1 grid-rows-5 md:grid-cols-6 md:grid-rows-2 gap-5 max-w-max-wrap md:mx-auto'>
				{/* Верхні дві картки — 50/50 (3 з 6 колонок кожна) */}
				<InfoCard cardInfo={cardData[0]} className='md:col-span-3' />
				<InfoCard cardInfo={cardData[2]} className='md:col-span-3' />

				{/* Нижні три картки — по 1/3 (2 з 6 колонок кожна) */}
				<InfoCard cardInfo={cardData[1]} className='md:col-span-2' />
				<InfoCard cardInfo={cardData[3]} className='md:col-span-2' />
				<InfoCard cardInfo={cardData[4]} className='md:col-span-2' />
			</div>
			<div className={'md:hidden mt-[100px] mx-4'}>
				<YCarousel<ICard>
					slideClassName={'h-[220px]'}
					slides={cardData}
					renderSlide={card => (
						<div className={'p-4'}>
							<InfoCard cardInfo={card} />
						</div>
					)}
				/>
			</div>
		</>
	)
}

export default OurCalculation
