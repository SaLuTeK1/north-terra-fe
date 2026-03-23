'use client'

import React from 'react'

import { IProject } from '@/shared/interfaces/project.interface'

import NotableProjectsDesktop from './NotableProjectsDesktop'
import NotableProjectsMobile from './NotableProjectsMobile'

export default function NotableProjects({
	projects
}: {
	projects?: IProject[]
}) {
	const projectsToShow = (projects ?? []).slice(0, 9)
	const mobileProjects = (projects ?? []).slice(0, 5)

	return (
		<section
			id='projects'
			className='mx-4 my-[50px] max-w-[1380px] md:mx-auto md:my-[100px]'
		>
			<NotableProjectsMobile projects={mobileProjects} />
			<NotableProjectsDesktop projects={projectsToShow} />
		</section>
	)
}
