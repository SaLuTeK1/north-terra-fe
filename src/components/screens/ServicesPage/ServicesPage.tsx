import React from 'react'

import ProjectHighlight from '@/components/screens/MainPage/ProjectHighlight/ProjectHighlight'
import OurServices from '@/components/screens/ServicesPage/OurServices'
import { FaQs } from '@/components/shared/FAQs/FAQs'
import { HeaderImage } from '@/components/shared/HeaderImage/HeaderImage'
import { MoreAboutUs } from '@/components/shared/MoreAboutUs/MoreAboutUs'

import { projectsService } from '@/services/projects.service'

import videoImage from '@/assets/images/Video.png'

const ServicesPage = async () => {
	const projectRes = await projectsService.getFeatured()

	return (
		<>
			<HeaderImage
				text={'What We Do?'}
				url={'/images/HeaderImages/HeaderPicture2.jpg'}
				objectPosition={'center'}
			/>

			<OurServices />
			<MoreAboutUs background={videoImage} />
			<ProjectHighlight projects={projectRes.data} />
			<FaQs />
		</>
	)
}

export default ServicesPage
