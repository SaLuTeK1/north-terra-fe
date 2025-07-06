import React from 'react'

import Vacancies from '@/components/screens/CareersPage/Vacancies'

const CareersPage = () => {
	return (
		<>
			<div className={'bg-gray-500 h-[300px] w-full'}></div>
			<div className={'px-4 md:w-wrap w-full md:max-w-wrap md:mx-auto my-[100px]'}>
				<Vacancies />
			</div>
		</>
	)
}

export default CareersPage
