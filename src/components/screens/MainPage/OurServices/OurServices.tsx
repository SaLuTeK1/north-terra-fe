import React from 'react'

import { InfoCard } from '@/components/shared/InfoCard/InfoCard'
import { HaasGroteskText } from '@/components/ui/haas-grotesk-text'

import { ourServices } from '@/configs/db'

const OurServices = () => {
	return (
		<div
			className={
				'mx-4 md:wrap md:mx-auto flex flex-col items-center mt-[50px] md:mt-[100px]'
			}
		>
			<HaasGroteskText
				className={'md:text-[75px] text-[40px] text-center font-medium'}
			>
				Our Services
			</HaasGroteskText>
			<section
				className={
					'grid grid-cols-1 md:grid-cols-3 gap-5 mb-[50px] md:mb-[100px] mt-6 md:mt-[50px]'
				}
			>
				{ourServices.map(service => (
					<InfoCard
						key={service.id}
						className={'h-[30.563rem]'}
						cardInfo={service}
					/>
				))}
			</section>
		</div>
	)
}

export default OurServices
