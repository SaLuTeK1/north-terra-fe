import React from 'react'

import ProjectsList from '@/components/screens/ProjectsPage/ProjectCard/ProjectsList'

const ProjectsPage = () => {
	return (
		<div>
			<div className={'bg-gray-500 h-[300px] w-full'}></div>
			<div className={'w-wrap mx-auto'}>
				<ProjectsList />
			</div>
		</div>
	)
}

export default ProjectsPage
