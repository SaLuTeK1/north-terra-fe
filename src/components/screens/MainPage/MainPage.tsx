'use client'

import React from 'react'

import { LetsTalkForm } from '@/components/screens/LetsTalksPage/LetsTalkForm'
import Introduction from '@/components/screens/MainPage/Introduction/Introduction'
import OurCalculation from '@/components/screens/MainPage/OurCalculation/OurCalculation'
import OurServices from '@/components/screens/MainPage/OurServices/OurServices'
import { FaQs } from '@/components/shared/FAQs/FAQs'

const MainPage = () => {
	return (
		<main className={'h-full'}>
			<Introduction />
			<OurCalculation />

			<OurServices />
			{/*{data&&*/}
			{/*<div className={'container mb-20'}>*/}
			{/* <ProjectAccordion />*/}
			{/*</div>*/}
			{/*}*/}
			<div className={'container'}>
				<LetsTalkForm />
			</div>
			<FaQs />
		</main>
	)
}

export default MainPage
