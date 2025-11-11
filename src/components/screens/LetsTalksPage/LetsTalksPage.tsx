import React from 'react'

import { LetsTalkForm } from '@/components/screens/LetsTalksPage/LetsTalkForm'
import { BlurCircle } from '@/components/shared/BlurCircle'
import { FaQs } from '@/components/shared/FAQs/FAQs'
import { HeaderImage } from '@/components/shared/HeaderImage/HeaderImage'
import StyledMap from '@/components/shared/StyledMap/StyledMap'

const LetsTalksPage = () => {

	return (
		<>
			<HeaderImage
				url={'/images/HeaderImages/HeaderPicture3.jpg'}
				objectPosition={'center 75%'}
				text={'Lets Talk'}
			/>
			<div
				className={
					'mx-4 lg:w-wrap max-w-max-wrap lg:mx-auto my-[50px] lg:my-[100px]'
				}
			>
				<div
					className={
						'flex md:flex-row flex-col justify-between gap-10 '
					}
				>
					<LetsTalkForm />
					<div className='flex-1  aspect-square '>
						<StyledMap />
					</div>
				</div>
			</div>
			<FaQs />
			<BlurCircle isRight />
		</>
	)
}

export default LetsTalksPage
