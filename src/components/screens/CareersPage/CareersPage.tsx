import React from 'react'

import Vacancies from '@/components/screens/CareersPage/Vacancies'

const CareersPage = () => {
	return (
		<>
			<div className={'bg-gray-500 h-[300px] w-full'}></div>
			<div className={'w-wrap max-w-wrap mx-auto my-[100px]'}>
				<Vacancies />
			</div>
		</>
	)
}

export default CareersPage
