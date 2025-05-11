import React from 'react'

import Introduction from '@/components/screens/MainPage/Introduction/Introduction'
import OurCalculation from '@/components/screens/MainPage/OurCalculation/OurCalculation'
import ProjectHighlight from '@/components/screens/MainPage/ProjectHighlight/ProjectHighlight'

const MainPage = () => {
	return (
		<main className={'h-full'}>
			<Introduction />
			<ProjectHighlight />
			<OurCalculation />
		</main>
	)
}

export default MainPage
