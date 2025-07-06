import React from 'react'

import ProjectsList from '@/components/screens/ProjectsPage/ProjectCard/ProjectsList'

const ProjectsPage = () => {
	return (
		<div>
			<div className={'bg-gray-500 h-[300px] w-full'}></div>
			<div className={'mx-4 md:w-wrap md:mx-auto'}>
				<ProjectsList />
			</div>
		</div>
	)
}

export default ProjectsPage
