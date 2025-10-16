'use client'

import React from 'react'

import { VacancyCard } from '@/components/screens/CareersPage/VacancyCard'

import { useSingleToggle } from '@/hooks/useToggleCard'

import { IVacancy } from '@/shared/interfaces/vacancies.interface'

interface VacanciesProps {
        vacancies: IVacancy[]
        isLoading?: boolean
        isUpdating?: boolean
}

const Vacancies = ({ vacancies, isLoading, isUpdating }: VacanciesProps) => {
        const { toggle, isActive } = useSingleToggle<string>('1')

        if (isLoading) {
                return (
                        <div className='flex flex-col gap-5'>
                                {Array.from({ length: 3 }).map((_, index) => (
                                        <div
                                                key={index}
                                                className='animate-pulse rounded-10 border border-main-grey/30 bg-white px-4 py-6 md:px-[30px]'
                                        >
                                                <div className='h-8 w-2/3 rounded bg-slate-200' />
                                                <div className='mt-4 h-4 w-full rounded bg-slate-200' />
                                                <div className='mt-2 h-4 w-5/6 rounded bg-slate-200' />
                                                <div className='mt-6 flex flex-wrap gap-3'>
                                                        {Array.from({ length: 3 }).map((__, tagIndex) => (
                                                                <div
                                                                        key={tagIndex}
                                                                        className='h-9 w-24 rounded-full bg-slate-200'
                                                                />
                                                        ))}
                                                </div>
                                        </div>
                                ))}
                        </div>
                )
        }

        if (!vacancies.length) {
                return (
                        <div className='rounded-10 border border-main-grey/30 bg-white px-4 py-8 text-center font-inter text-base text-main-blue md:text-lg'>
                                We are not hiring right now. Please check back soon.
                        </div>
                )
        }

        return (
                <div className={'flex flex-col gap-5'}>
                        {isUpdating && (
                                <div className='mx-auto flex items-center gap-2 text-sm text-main-blue md:text-base'>
                                        <svg
                                                className='h-4 w-4 animate-spin'
                                                xmlns='http://www.w3.org/2000/svg'
                                                fill='none'
                                                viewBox='0 0 24 24'
                                        >
                                                <circle
                                                        className='opacity-25'
                                                        cx='12'
                                                        cy='12'
                                                        r='10'
                                                        stroke='currentColor'
                                                        strokeWidth='4'
                                                />
                                                <path
                                                        className='opacity-75'
                                                        fill='currentColor'
                                                        d='M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z'
                                                />
                                        </svg>
                                        Updating roles…
                                </div>
                        )}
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
