import { keepPreviousData, useQuery } from '@tanstack/react-query'

import { projectsService } from '@/services/projects.service'

import { IProject } from '@/shared/interfaces/project.interface'
import { IPaginatedRes, IPaginationMeta } from '@/shared/types/responce.type'

const PROJECTS_QUERY_KEY = 'projects'

const useProjectsQuery = ({ page, limit }: IPaginationMeta) =>
        useQuery({
                queryKey: [PROJECTS_QUERY_KEY, 'list', page, limit],
                queryFn: async () => {
                        const response = await projectsService.getAll({ page, limit })

                        return response.data as IPaginatedRes<IProject[]>
                },
                placeholderData: keepPreviousData,
                retry: 1
        })

const useFeaturedProjectsQuery = () =>
        useQuery({
                queryKey: [PROJECTS_QUERY_KEY, 'featured'],
                queryFn: async () => {
                        const response = await projectsService.getFeatured()

                        return response.data as IProject[]
                },
                staleTime: 1000 * 60 * 10,
                retry: 1
        })

export { PROJECTS_QUERY_KEY, useFeaturedProjectsQuery, useProjectsQuery }
