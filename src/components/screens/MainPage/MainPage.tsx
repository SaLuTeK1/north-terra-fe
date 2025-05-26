import React from 'react'

import Introduction from '@/components/screens/MainPage/Introduction/Introduction'
import OurCalculation from '@/components/screens/MainPage/OurCalculation/OurCalculation'
import OurServices from '@/components/screens/MainPage/OurServices/OurServices'
import ProjectHighlight from '@/components/screens/MainPage/ProjectHighlight/ProjectHighlight'
import { MoreAboutUs } from '@/components/shared/MoreAboutUs/MoreAboutUs'

const MainPage = () => {
	return (
		<main className={'h-full'}>
			<Introduction />
			<ProjectHighlight />
			<OurCalculation />
			<MoreAboutUs />
			<OurServices />
		</main>
	)
}

export default MainPage
