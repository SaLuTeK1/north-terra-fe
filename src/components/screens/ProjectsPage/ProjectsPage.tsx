'use client'

import ProjectsList from '@/components/screens/ProjectsPage/ProjectCard/ProjectsList'
import { HeaderImage } from '@/components/shared/HeaderImage/HeaderImage'

import { useProjectsQuery } from '@/hooks/api/useProjectsQueries'

const DEFAULT_PAGE = 1
const DEFAULT_LIMIT = 20

const ProjectsPage = () => {
        const { data, isPending, isError, error } = useProjectsQuery({
                page: DEFAULT_PAGE,
                limit: DEFAULT_LIMIT
        })

        return (
                <div>
                        <HeaderImage
                                url={'/images/HeaderImages/HeaderPhoto1.jpg'}
                                text={'Our Projects'}
                        />
                        <div className={'mx-4 md:w-wrap max-w-max-wrap md:mx-auto py-10'}>
                                {isError && (
                                        <div className='mb-6 rounded-10 border border-red-200 bg-red-50 px-4 py-3 text-red-600'>
                                                {error instanceof Error
                                                        ? error.message
                                                        : 'Unable to load projects at the moment.'}
                                        </div>
                                )}
                                {isPending ? (
                                        <div className='grid gap-6 md:grid-cols-2'>
                                                {Array.from({ length: 4 }).map((_, index) => (
                                                        <div
                                                                key={index}
                                                                className='animate-pulse rounded-10 border border-main-grey/30 bg-white p-6'
                                                        >
                                                                <div className='h-48 w-full rounded bg-slate-200' />
                                                                <div className='mt-4 h-6 w-2/3 rounded bg-slate-200' />
                                                                <div className='mt-2 h-4 w-full rounded bg-slate-200' />
                                                                <div className='mt-2 h-4 w-5/6 rounded bg-slate-200' />
                                                        </div>
                                                ))}
                                        </div>
                                ) : (
                                        data && <ProjectsList projects={data.data} />
                                )}
                        </div>
                </div>
        )
}

export default ProjectsPage
