import React from 'react'

import { VacancyCard } from '@/components/screens/CareersPage/VacancyCard'

import { vacancies } from '@/configs/db'

const Vacancies = () => {
	return (
		<div className={'flex flex-col gap-5'}>
			{vacancies.map(vacancy => (
				<VacancyCard
					className={''}
					key={vacancy.id}
					vacancy={vacancy}
				/>
			))}
		</div>
	)
}

export default Vacancies
