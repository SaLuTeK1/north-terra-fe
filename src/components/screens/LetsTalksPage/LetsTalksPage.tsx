import React from 'react'

import { LetsTalkForm } from '@/components/screens/LetsTalksPage/LetsTalkForm'
import { FaQs } from '@/components/shared/FAQs/FAQs'
import { HeaderImage } from '@/components/shared/HeaderImage/HeaderImage'

const LetsTalksPage = () => {
	return (
		<>
			<HeaderImage url={'/images/HeaderImages/HeaderPicture3.jpg'} objectPosition={'center 75%'} text={'Lets Talk'}/>
			<div
				className={'mx-4 lg:w-wrap max-w-max-wrap lg:mx-auto my-[50px] lg:my-[100px]'}
			>
				<div
					className={
						'flex md:flex-row flex-col justify-between gap-5'
					}
				>
					<LetsTalkForm />
					<div
						className={'bg-gray-500 w-full aspect-square md:flex-1'}
					></div>
				</div>
			</div>
			<FaQs />
		</>
	)
}

export default LetsTalksPage
