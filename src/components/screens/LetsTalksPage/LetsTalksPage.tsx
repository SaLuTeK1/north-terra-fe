import Image from 'next/image'
import React from 'react'

import { LetsTalkForm } from '@/components/screens/LetsTalksPage/LetsTalkForm'

const LetsTalksPage = () => {
	return (
		<>
			<div className={' relative lg:min-h-screen pb-[65px]'}>
				<Image
					className='absolute inset-0 z-[-1]'
					src='/images/HeaderImages/HeaderPicture3.jpg'
					style={{ objectFit: 'cover' }}
					fill
					alt='Lets Talk'
				/>
				<div className='container pt-[130px] pb-7 lg:pb-0 lg:pt-[161px]'>
					<LetsTalkForm />
				</div>
			</div>
		</>
	)
}

export default LetsTalksPage
