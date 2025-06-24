import React from 'react'

import { LetsTalkForm } from '@/components/screens/LetsTalksPage/LetsTalkForm'
import { FaQs } from '@/components/shared/FAQs/FAQs'

const LetsTalksPage = () => {
	return (
		<>
			<div className={'bg-gray-500 h-[300px] w-full'}></div>
			<div className={'wrap mx-auto my-[100px]'}>
				<div className={'flex justify-between gap-5'}>
					<LetsTalkForm />
					<div className={'bg-gray-500 flex-1'}></div>
				</div>
			</div>
			<FaQs />
		</>
	)
}

export default LetsTalksPage
