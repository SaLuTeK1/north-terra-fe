'use client'

import React from 'react'

import { LetsTalkForm } from '@/components/screens/LetsTalksPage/LetsTalkForm'
import Introduction from '@/components/screens/MainPage/Introduction/Introduction'
import OurCalculation from '@/components/screens/MainPage/OurCalculation/OurCalculation'
import OurServices from '@/components/screens/MainPage/OurServices/OurServices'
import { FaQs } from '@/components/shared/FAQs/FAQs'

import { useProjectsQuery } from '@/hooks/api/useProjectsQueries'
import { ProjectAccordion } from '@/components/screens/MainPage/ProjectHighlight/ProjectHighlight'

const MainPage = () => {
	const { data, isPending, isError, error } = useProjectsQuery({
		page: 1,
		limit: 20
	})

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
