import Image from 'next/image'
import React from 'react'

import { LetsTalkForm } from '@/components/screens/LetsTalksPage/LetsTalkForm'

const LetsTalksPage = () => {
	return (
		<>
			<div className={' relative h-screen'}>
				<Image
					className='absolute inset-0 z-[-1]'
					src='/images/HeaderImages/HeaderPicture3.jpg'
					style={{ objectFit: 'cover' }}
					fill
					alt='Lets Talk'
				/>
				<div className='max-w-max-wrap  py-[50px] lg:py-[100px] mx-4 lg:mx-auto'>
					<LetsTalkForm />
				</div>
			</div>
		</>
	)
}

export default LetsTalksPage
