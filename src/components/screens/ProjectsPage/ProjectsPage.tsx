import React from 'react'

import ProjectsList from '@/components/screens/ProjectsPage/ProjectCard/ProjectsList'
import { HeaderImage } from '@/components/shared/HeaderImage/HeaderImage'

import { projectsService } from '@/services/projects.service'

const ProjectsPage = async () => {
	const res = await projectsService.getAll({
		page: 1
	})

	return (
		<div>
			<HeaderImage
				url={'/images/HeaderImages/HeaderPhoto1.jpg'}
				text={'Our Projects'}
			/>
			<div className={'mx-4 md:w-wrap max-w-max-wrap md:mx-auto'}>
				<ProjectsList projects={res.data.data} />
			</div>
		</div>
	)
}

export default ProjectsPage
