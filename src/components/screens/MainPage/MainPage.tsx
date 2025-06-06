import React from 'react'

import { OurEquip } from '@/components/screens/AboutUs/OurEquip/OurEquip'
import Introduction from '@/components/screens/MainPage/Introduction/Introduction'
import OurCalculation from '@/components/screens/MainPage/OurCalculation/OurCalculation'
import { OurRecommendations } from '@/components/screens/MainPage/OurServices/OurRecommendations'
import OurServices from '@/components/screens/MainPage/OurServices/OurServices'
import ProjectHighlight from '@/components/screens/MainPage/ProjectHighlight/ProjectHighlight'
import { MoreAboutUs } from '@/components/shared/MoreAboutUs/MoreAboutUs'

import videoImage from '@/assets/images/Video.png'

const MainPage = () => {
	return (
		<main className={'h-full'}>
			<Introduction />
			<OurCalculation />
			<ProjectHighlight />
			<OurServices />
			<OurEquip />
			<OurRecommendations />
			<MoreAboutUs background={videoImage} />
		</main>
	)
}

export default MainPage
