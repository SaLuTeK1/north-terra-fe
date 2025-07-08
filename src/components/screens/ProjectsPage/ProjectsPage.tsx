import React from 'react'

import ProjectsList from '@/components/screens/ProjectsPage/ProjectCard/ProjectsList'
import { HeaderImage } from '@/components/shared/HeaderImage/HeaderImage'

const ProjectsPage = () => {
	return (
		<div>
			<HeaderImage url={'/images/HeaderImages/HeaderPhoto1.jpg'} text={'Our Projects'}/>
			<div className={'mx-4 md:w-wrap max-w-max-wrap md:mx-auto'}>
				<ProjectsList />
			</div>
		</div>
	)
}

export default ProjectsPage
