import { keepPreviousData, useQuery } from '@tanstack/react-query'

import { vacanciesService } from '@/services/vacancies.service'

import { IVacancy } from '@/shared/interfaces/vacancies.interface'
import { IPaginatedRes } from '@/shared/types/responce.type'

const VACANCIES_QUERY_KEY = 'vacancies'

const useVacanciesQuery = (page: number, limit: number) =>
	useQuery({
		queryKey: [VACANCIES_QUERY_KEY, page, limit],
		queryFn: async () => {
			const response = await vacanciesService.get({ page, limit })

			return response.data as IPaginatedRes<IVacancy[]>
		},
		placeholderData: keepPreviousData,
		retry: 1
	})

export { VACANCIES_QUERY_KEY, useVacanciesQuery }
