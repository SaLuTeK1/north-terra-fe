import { apiService } from '@/services/api.service'

import { urls } from '@/configs/urls'
import { IVacancy } from '@/shared/interfaces/vacancies.interface'
import { IPaginatedRes, IRes } from '@/shared/types/responce.type'

const vacanciesService = {
	get: (): IRes<IPaginatedRes<IVacancy[]>> =>
		apiService.get(urls.vacancies.base),
	apply: (vacancyId: string, data: FormData): IRes<void> =>
		apiService.post(urls.candidates.byVacancyId(vacancyId), data, {
			headers: { 'Content-Type': 'multipart/form-data' }
		})
}

export { vacanciesService }
