import { apiService } from '@/services/api.service'
import { urls } from '@/configs/urls'
import { IRes } from '@/shared/types/responce.type'
import { IVacancy } from '@/shared/interfaces/vacancies.interface'

const vacanciesService = {
	get: ():IRes<IVacancy[]> => apiService.get(urls.vacancies.base)
}

export { vacanciesService }