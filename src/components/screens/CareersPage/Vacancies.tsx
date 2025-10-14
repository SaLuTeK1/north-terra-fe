'use client'

import React from 'react'

import { VacancyCard } from '@/components/screens/CareersPage/VacancyCard'

import { useSingleToggle } from '@/hooks/useToggleCard'

import { IVacancy } from '@/shared/interfaces/vacancies.interface'

const Vacancies = ({vacancies}: { vacancies: IVacancy[] }) => {
	const { toggle, isActive } = useSingleToggle<string>('1')

	return (
		<div className={'flex flex-col gap-5'}>
			{vacancies?.map(vacancy => (
				<VacancyCard
					className={''}
					key={vacancy.id}
					vacancy={vacancy}
					isActive={isActive(vacancy.id)}
					onToggle={() => toggle(vacancy.id)}
				/>
			))}
		</div>
	)
}

export default Vacancies
