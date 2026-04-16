'use client'

import { useMemo, useState } from 'react'

import ProjectsList from '@/components/screens/ProjectsPage/ProjectCard/ProjectsList'
import { HeaderImage } from '@/components/shared/HeaderImage/HeaderImage'

import { useProjectsQuery } from '@/hooks/api/useProjectsQueries'

const DEFAULT_PAGE = 1
const DEFAULT_LIMIT = 20

const ProjectsPage = () => {
	const [activeFilter, setActiveFilter] = useState('all')

	const { data, isPending, isError, error } = useProjectsQuery({
		page: DEFAULT_PAGE,
		limit: DEFAULT_LIMIT
	})

	// const mockProjects: IProject[] = [
	// 	{
	// 		id: '1',
	// 		name: 'Downtown Commercial Excavation',
	// 		smallDescription:
	// 			'Full-cycle excavation and site preparation for a 12-floor commercial building in downtown Toronto.',
	// 		type: 'Commercial',
	// 		projectBanner: '/images/projects/project-1-banner.jpg',
	// 		projectDate: '2024-06-12',
	// 		title: 'Heavy Excavation & Foundation Work',
	// 		createdAt: new Date().toISOString(),
	// 		area: {
	// 			location: 'Toronto, ON',
	// 			images: [
	// 				'/images/ProjectsImages/Amazon.jpg',
	// 				'/images/projects/project-1-2.jpg',
	// 				'/images/projects/project-1-3.jpg'
	// 			]
	// 		},
	// 		sections: [
	// 			{
	// 				id: '1-1',
	// 				name: 'Project Overview',
	// 				text: 'This project involved large-scale excavation for a commercial complex in the city core. The site required precision work due to nearby infrastructure and limited space.'
	// 			},
	// 			{
	// 				id: '1-2',
	// 				name: 'Challenges',
	// 				text: 'Limited access points and strict urban safety regulations required advanced coordination between engineering and on-site teams.'
	// 			},
	// 			{
	// 				id: '1-3',
	// 				name: 'Outcome',
	// 				text: 'Completed ahead of schedule with optimized soil management and zero safety incidents.'
	// 			}
	// 		]
	// 	},
	//
	// 	{
	// 		id: '2',
	// 		name: 'Residential Land Development',
	// 		smallDescription:
	// 			'Site clearing, grading, and underground utilities installation for a 50-home residential community.',
	// 		type: 'Residential',
	// 		projectBanner: '/images/projects/project-2-banner.jpg',
	// 		projectDate: '2023-09-03',
	// 		title: 'Subdivision Infrastructure Development',
	// 		createdAt: new Date().toISOString(),
	// 		area: {
	// 			location: 'Mississauga, ON',
	// 			images: [
	// 				'/images/ProjectsImages/Amazon.jpg',
	// 				'/images/projects/project-2-2.jpg'
	// 			]
	// 		},
	// 		sections: [
	// 			{
	// 				id: '2-1',
	// 				name: 'Scope of Work',
	// 				text: 'The project included land clearing, grading, stormwater systems, and installation of underground utilities.'
	// 			},
	// 			{
	// 				id: '2-2',
	// 				name: 'Execution',
	// 				text: 'Advanced GPS-controlled machinery was used to ensure precision grading and reduced material waste.'
	// 			},
	// 			{
	// 				id: '2-3',
	// 				name: 'Results',
	// 				text: 'All infrastructure was delivered within 4 months, enabling timely home construction for developers.'
	// 			}
	// 		]
	// 	},
	//
	// 	{
	// 		id: '3',
	// 		name: 'Industrial Site Preparation',
	// 		smallDescription:
	// 			'Comprehensive earthworks and foundation excavation for a logistics warehouse facility.',
	// 		type: 'Industrial',
	// 		projectBanner: '/images/projects/project-3-banner.jpg',
	// 		projectDate: '2025-01-18',
	// 		title: 'Warehouse Earthworks & Ground Stabilization',
	// 		createdAt: new Date().toISOString(),
	// 		area: {
	// 			location: 'Vaughan, ON',
	// 			images: [
	// 				'/images/ProjectsImages/Amazon.jpg',
	// 				'/images/projects/project-3-2.jpg',
	// 				'/images/projects/project-3-3.jpg',
	// 				'/images/projects/project-3-4.jpg'
	// 			]
	// 		},
	// 		sections: [
	// 			{
	// 				id: '3-1',
	// 				name: 'Initial Assessment',
	// 				text: 'The site required soil stabilization due to high groundwater levels and variable terrain.'
	// 			},
	// 			{
	// 				id: '3-2',
	// 				name: 'Technical Solution',
	// 				text: 'Ground improvement techniques including compaction and drainage systems were implemented.'
	// 			},
	// 			{
	// 				id: '3-3',
	// 				name: 'Final Delivery',
	// 				text: 'The stabilized site now supports a 200,000 sq.ft. industrial warehouse with reinforced foundations.'
	// 			}
	// 		]
	// 	}
	// ]

	const filters = useMemo(() => {
		const uniqueTypes = Array.from(
			new Set(
				data?.data.map(project => project.type.trim().toLowerCase())
			)
		)

		return ['all', ...uniqueTypes]
	}, [data])

	const filteredProjects = useMemo(() => {
		if (activeFilter === 'all') return data?.data

		return data?.data.filter(
			project => project.type.trim().toLowerCase() === activeFilter
		)
	}, [activeFilter, data])

	return (
		<div className={'min-h-screen'}>
			<HeaderImage
				url={'/images/HeaderImages/HeaderPhoto1.jpg'}
				text={'NOTABLE PROJECTS'}
				withFilters
				filters={filters}
				activeFilter={activeFilter}
				onFilterChange={setActiveFilter}
			/>
			<div className={'container py-10'}>
				{isError && (
					<div className='mb-6 rounded-10 border border-red-200 bg-red-50 px-4 py-3 text-red-600'>
						{error instanceof Error
							? error.message
							: 'Unable to load projects at the moment.'}
					</div>
				)}
				{isPending ?  (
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
					<ProjectsList projects={filteredProjects || []} />
				)}
			</div>
		</div>
	)
}

export default ProjectsPage
