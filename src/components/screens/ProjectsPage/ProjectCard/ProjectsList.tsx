'use client'

import React from 'react'

import { ProjectCard } from '@/components/screens/ProjectsPage/ProjectCard/ProjectCard'

import { useSingleToggle } from '@/hooks/useToggleCard'

import { mockProjects } from '@/configs/db'

const ProjectsList = () => {
	const { toggle, isActive } = useSingleToggle<string>('1')
	return (
		<div className={'mt-10'}>
			{mockProjects.map(project => (
				<ProjectCard
					key={project.id}
					data={project}
					isActive={isActive(project.id)}
					onToggle={() => toggle(project.id)}
				/>
			))}
		</div>
	)
}

export default ProjectsList
