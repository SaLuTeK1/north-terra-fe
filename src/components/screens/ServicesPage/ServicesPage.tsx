import React from 'react'

import { DigDipper } from '@/components/screens/ServicesPage/DigDipper'
import { InfoCard } from '@/components/shared/InfoCard/InfoCard'

import { ourServices } from '@/configs/db'

const ServicesPage = () => {
	return (
		<div className={'mx-auto wrap'}>
			<section className={'grid grid-cols-3 gap-5 mb-[100px] mt-[50px]'}>
				{ourServices.map(service => (
					<InfoCard
						key={service.id}
						className={'h-[30.563rem]'}
						cardInfo={service}
					/>
				))}
			</section>
			<DigDipper />
		</div>
	)
}

export default ServicesPage
