import React from 'react'

import ProjectHighlight from '@/components/screens/MainPage/ProjectHighlight/ProjectHighlight'
import { DigDipper } from '@/components/screens/ServicesPage/DigDipper'
import { FaQs } from '@/components/shared/FAQs/FAQs'
import { InfoCard } from '@/components/shared/InfoCard/InfoCard'
import { MoreAboutUs } from '@/components/shared/MoreAboutUs/MoreAboutUs'

import videoImage from '@/assets/images/Video.png'

import { ourServices } from '@/configs/db'

const ServicesPage = () => {
	return (
		<>
			<div className={'bg-gray-500 h-[300px] w-full'}></div>
			<div className={'mx-auto wrap'}>
				<section
					className={'grid grid-cols-3 gap-5 mb-[100px] mt-[50px]'}
				>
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
			<MoreAboutUs background={videoImage} />
			<ProjectHighlight />
			<FaQs />
		</>
	)
}

export default ServicesPage
