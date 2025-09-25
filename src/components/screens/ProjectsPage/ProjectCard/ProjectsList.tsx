'use client'

import React from 'react'

import { ProjectCard } from '@/components/screens/ProjectsPage/ProjectCard/ProjectCard'
import { BlurCircle } from '@/components/shared/BlurCircle'

import { useSingleToggle } from '@/hooks/useToggleCard'

import { IProject } from '@/shared/interfaces/project.interface'

interface IProps {
	projects: IProject[]
}

const ProjectsList = ({ projects }: IProps) => {
	const { toggle, isActive } = useSingleToggle<string>('1')
	return (
		<div className={'mt-10'}>
			{projects.map((project, index) => (
				<>
					<ProjectCard
						key={project.id}
						data={project}
						isActive={isActive(project.id)}
						onToggle={() => toggle(project.id)}
					/>
					<BlurCircle key={project.id + 'bc'} isRight={index / 2 === 0} />
				</>
			))}
		</div>
	)
}

export default ProjectsList
