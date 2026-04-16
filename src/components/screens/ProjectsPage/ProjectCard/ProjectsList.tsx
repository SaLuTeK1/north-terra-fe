'use client'

import gsap from 'gsap'
import Link from 'next/link'
import React, { useLayoutEffect, useRef } from 'react'

import { ProjectCard } from '@/components/screens/ProjectsPage/ProjectCard/ProjectCard'

import { useSingleToggle } from '@/hooks/useToggleCard'

import { IProject } from '@/shared/interfaces/project.interface'

interface IProps {
	projects: IProject[]
}

const ProjectsList = ({ projects }: IProps) => {
	const { toggle, isActive } = useSingleToggle<string>('1')
	const containerRef = useRef<HTMLDivElement | null>(null)

	useLayoutEffect(() => {
		if (!containerRef.current) return

		const ctx = gsap.context(() => {
			const cards = gsap.utils.toArray<HTMLElement>('.project-list-item')
			if (cards.length === 0) return

			gsap.fromTo(
				cards,
				{
					autoAlpha: 0,
					y: 32,
					scale: 0.96
				},
				{
					autoAlpha: 1,
					y: 0,
					scale: 1,
					duration: 0.5,
					ease: 'power3.out',
					stagger: 0.12,
					clearProps: 'transform,opacity'
				}
			)
		}, containerRef)

		return () => ctx.revert()
	}, [projects])

	return (
		<div ref={containerRef} className={'grid gap-5 md:grid-cols-2'}>
			{projects.map(project => (
				<Link
					target={'_blank'}
					href={`/projects/${project.id}`}
					key={project.id}
					className='project-list-item'
				>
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
