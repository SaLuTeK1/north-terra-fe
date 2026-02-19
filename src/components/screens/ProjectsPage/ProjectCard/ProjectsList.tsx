'use client'

import React, { Fragment } from 'react'

import { ProjectCard } from '@/components/screens/ProjectsPage/ProjectCard/ProjectCard'

import { useSingleToggle } from '@/hooks/useToggleCard'

import { IProject } from '@/shared/interfaces/project.interface'
import Link from 'next/link'

interface IProps {
	projects: IProject[]
}

const ProjectsList = ({ projects }: IProps) => {
	const { toggle, isActive } = useSingleToggle<string>('1')
	return (
		<div className={'mt-10 grid gap-5 md:grid-cols-2'}>
			{projects.map((project) => (
				<Link href={`/projects/${project.id}`} key={project.id}>
					<ProjectCard
						data={project}
						isActive={isActive(project.id)}
						onToggle={() => toggle(project.id)}
					/>
				</Link>
			))}
		</div>
	)
}

export default ProjectsList
