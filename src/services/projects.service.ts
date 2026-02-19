import { apiService } from '@/services/api.service'

import { urls } from '@/configs/urls'
import { IProject } from '@/shared/interfaces/project.interface'
import {
	IPaginatedRes,
	IPaginationMeta,
	IRes
} from '@/shared/types/responce.type'

const projectsService = {
	getAll: ({
		page,
		limit
	}: IPaginationMeta): IRes<IPaginatedRes<IProject[]>> =>
		apiService.get(urls.projects.base, {
			params: {
				page,
				limit
			}
		}),
	getFeatured: (): IRes<IProject[]> => apiService.get(urls.projects.featured),
	getById: (id: string): IRes<IProject> =>
		apiService.get(urls.projects.byId(id))
}

export { projectsService }
