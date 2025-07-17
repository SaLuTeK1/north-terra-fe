'use client'

import React from 'react'

import { ProjectCard } from '@/components/screens/ProjectsPage/ProjectCard/ProjectCard'

import { useSingleToggle } from '@/hooks/useToggleCard'

import { IProject } from '@/shared/interfaces/project.interface'

interface IProps {
	projects: IProject[]
}

const ProjectsList = ({ projects }: IProps) => {
	const { toggle, isActive } = useSingleToggle<string>('1')
	console.log(projects)
	return (
		<div className={'mt-10'}>
			{projects.map(project => (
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
