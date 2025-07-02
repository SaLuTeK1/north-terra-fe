import React from 'react'

import { LetsTalkForm } from '@/components/screens/LetsTalksPage/LetsTalkForm'
import { FaQs } from '@/components/shared/FAQs/FAQs'

const LetsTalksPage = () => {
	return (
		<>
			<div className={'bg-gray-500 h-[300px] w-full'}></div>
			<div
				className={'mx-4 lg:w-wrap lg:mx-auto my-[50px] lg:my-[100px]'}
			>
				<div
					className={
						'flex lg:flex-row flex-col justify-between gap-5'
					}
				>
					<LetsTalkForm />
					<div
						className={'bg-gray-500 w-full aspect-square lg:flex-1'}
					></div>
				</div>
			</div>
			<FaQs />
		</>
	)
}

export default LetsTalksPage
