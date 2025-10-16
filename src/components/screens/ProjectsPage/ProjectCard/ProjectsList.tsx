'use client'

import React, { Fragment } from 'react'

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
                                <Fragment key={project.id}>
                                        <ProjectCard
                                                data={project}
                                                isActive={isActive(project.id)}
                                                onToggle={() => toggle(project.id)}
                                        />
                                        <BlurCircle isRight={index % 2 === 0} />
                                </Fragment>
                        ))}
                </div>
        )
}

export default ProjectsList
