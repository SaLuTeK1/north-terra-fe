import React from 'react'

import ProjectHighlight from '@/components/screens/MainPage/ProjectHighlight/ProjectHighlight'
import { FaQs } from '@/components/shared/FAQs/FAQs'
import { HeaderImage } from '@/components/shared/HeaderImage/HeaderImage'
import { MoreAboutUs } from '@/components/shared/MoreAboutUs/MoreAboutUs'

import { projectsService } from '@/services/projects.service'

import videoImage from '@/assets/images/Video.png'
import OurServices from '@/components/screens/MainPage/OurServices/OurServices'
import { DigDipper } from '@/components/screens/ServicesPage/DigDipper'
import { BlurCircle } from '@/components/shared/BlurCircle'

const ServicesPage = async () => {
	const projectRes = await projectsService.getFeatured()

	return (
		<>
			<HeaderImage
				text={'What We Do?'}
				url={'/images/HeaderImages/HeaderPicture2.jpg'}
				objectPosition={'center'}
			/>

			<OurServices noTitle/>
			<BlurCircle isRight/>
			<DigDipper />
			<MoreAboutUs background={videoImage} />
			<ProjectHighlight projects={projectRes.data} />
			<BlurCircle/>
			<FaQs />
		</>
	)
}

export default ServicesPage
