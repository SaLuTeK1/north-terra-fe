'use client'

import React from 'react'

import { DigDipper } from '@/components/screens/ServicesPage/DigDipper'
import { InfoCard } from '@/components/shared/InfoCard/InfoCard'

import { ourServices } from '@/configs/db'

const OurServices = () => {
	return (
		<div className='mx-4 max-w-max-wrap md:mx-auto md:w-wrap'>
			{/* === Секція карток === */}
			<section className='mb-[50px] w-full lg:mb-[100px] mt-6 lg:mt-[50px]'>
				{/* Mobile слайдер */}
				<div className='md:hidden py-3.5 flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-pl-4'>
					{ourServices.map(service => (
						<div
							key={service.id}
							className='snap-start shrink-0 w-[55%]'
						>
							<InfoCard
								className='aspect-[224/307] h-[73vw] lg:h-[310px] shadow-main-tf'
								cardInfo={service}
							/>
						</div>
					))}
				</div>

				{/* Desktop grid */}
				<div className='hidden md:grid grid-cols-3 gap-5'>
					{ourServices.map(service => (
						<InfoCard
							key={service.id}
							className='h-[30.563rem]'
							cardInfo={service}
						/>
					))}
				</div>
			</section>

			<DigDipper />
		</div>
	)
}

export default OurServices
