import React from 'react'

import { OurRecommendations } from '@/components/screens/MainPage/OurServices/OurRecommendations'
import { InfoCard } from '@/components/shared/InfoCard/InfoCard'
import { HaasGroteskText } from '@/components/ui/haas-grotesk-text'

import { ourServices } from '@/configs/db'

const OurServices = () => {
	return (
		<div className={'wrap mx-auto flex flex-col items-center mt-[100px]'}>
			<HaasGroteskText className={'text-[75px] text-center font-medium'}>
				Our Services
			</HaasGroteskText>
			<section className={'grid grid-cols-3 gap-5 mb-[100px] mt-[50px]'}>
				{ourServices.map(service => (
					<InfoCard
						key={service.id}
						className={'h-[30.563rem]'}
						cardInfo={service}
					/>
				))}
			</section>
			<OurRecommendations />
		</div>
	)
}

export default OurServices
