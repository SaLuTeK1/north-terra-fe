import dynamic from 'next/dynamic'
import React from 'react'

import Introduction from '@/components/screens/MainPage/Introduction/Introduction'
import OurCalculation from '@/components/screens/MainPage/OurCalculation/OurCalculation'
import OurServices from '@/components/screens/MainPage/OurServices/OurServices'
import { BlurCircle } from '@/components/shared/BlurCircle'
import { FaQs } from '@/components/shared/FAQs/FAQs'
import { MoreAboutUs } from '@/components/shared/MoreAboutUs/MoreAboutUs'

import { projectsService } from '@/services/projects.service'

import videoImage from '@/assets/images/Hook.png'

// Lazy load components that contain heavy content
const LazyOurEquip = dynamic(
	() =>
		import('@/components/screens/AboutUs/OurEquip/OurEquip').then(mod => ({
			default: mod.OurEquip
		})),
	{
		loading: () => (
			<div className='h-[400px] bg-gray-100 animate-pulse rounded-lg' />
		)
	}
)

const LazyOurValues = dynamic(
	() =>
		import('@/components/screens/MainPage/OurValues/OurValues').then(
			mod => ({ default: mod.OurValues })
		),
	{
		loading: () => (
			<div className='h-[600px] bg-gray-100 animate-pulse rounded-lg' />
		)
	}
)

const LazyProjectHighlight = dynamic(
	() =>
		import(
			'@/components/screens/MainPage/ProjectHighlight/ProjectHighlight'
		),
	{
		loading: () => (
			<div className='h-[500px] bg-gray-100 animate-pulse rounded-lg' />
		)
	}
)

const MainPage = async () => {
	const projectRes = await projectsService.getFeatured()

	return (
		<main className={'h-full'}>
			<Introduction />
			<OurCalculation />
			<BlurCircle isRight />
			{projectRes.data && projectRes.data.length > 0 && (
				<LazyProjectHighlight projects={projectRes.data} />
			)}
			<BlurCircle />
			<OurServices />
			<LazyOurEquip />
			<MoreAboutUs background={videoImage} />
			<BlurCircle isRight />
			{/*<OurRecommendations />*/}
			<LazyOurValues />
			<FaQs />
			<BlurCircle />
		</main>
	)
}

export default MainPage
