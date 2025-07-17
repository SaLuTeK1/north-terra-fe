import React from 'react'

import { OurEquip } from '@/components/screens/AboutUs/OurEquip/OurEquip'
import Introduction from '@/components/screens/MainPage/Introduction/Introduction'
import OurCalculation from '@/components/screens/MainPage/OurCalculation/OurCalculation'
import OurServices from '@/components/screens/MainPage/OurServices/OurServices'
import { OurValues } from '@/components/screens/MainPage/OurValues/OurValues'
import ProjectHighlight from '@/components/screens/MainPage/ProjectHighlight/ProjectHighlight'
import { FaQs } from '@/components/shared/FAQs/FAQs'
import { MoreAboutUs } from '@/components/shared/MoreAboutUs/MoreAboutUs'

import { projectsService } from '@/services/projects.service'

import videoImage from '@/assets/images/Hook.png'

const MainPage = async () => {
	const projectRes = await projectsService.getFeatured()

	return (
		<main className={'h-full'}>
			<Introduction />
			<OurCalculation />
			{projectRes.data && projectRes.data.length > 0 && (
				<ProjectHighlight projects={projectRes.data} />
			)}
			<OurServices />
			<OurEquip />
			<MoreAboutUs background={videoImage} />
			{/*<OurRecommendations />*/}
			<OurValues />
			<FaQs />
		</main>
	)
}

export default MainPage
