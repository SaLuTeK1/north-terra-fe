import React from 'react'

import Vacancies from '@/components/screens/CareersPage/Vacancies'
import { HeaderImage } from '@/components/shared/HeaderImage/HeaderImage'

import { vacanciesService } from '@/services/vacancies.service'

const CareersPage = async () => {
	const res = await vacanciesService.get()

	return (
		<>
			<HeaderImage
				url={'/images/HeaderImages/HeaderPicture3.jpg'}
				objectPosition={'center 75%'}
				text={'Our Roles'}
			/>
			<div
				className={
					'px-4 md:w-wrap w-full md:max-w-max-wrap md:mx-auto my-[50px] md:my-[100px]'
				}
			>
				{res && <Vacancies vacancies={res.data.data} />}
			</div>
		</>
	)
}

export default CareersPage
