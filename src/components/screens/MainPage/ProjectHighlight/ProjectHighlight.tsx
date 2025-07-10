'use client'

import React, { useMemo, useState } from 'react'

import ProjectsCarousel from '@/components/screens/MainPage/ProjectHighlight/ProjectsCarousel'
import { ActiveButton } from '@/components/shared/ActiveButton/ActiveButton'
import { CaseCard } from '@/components/shared/CaseCard/CaseCard'
import { ProjectInfo } from '@/components/shared/ProjectInfo/ProjectInfo'
import { HaasGroteskText } from '@/components/ui/haas-grotesk-text'
import { VideoButton } from '@/components/ui/video-button'

import { cn } from '@/lib/utils'
import { IProject } from '@/shared/interfaces/project.interface'

interface IProps {
	projects: IProject[]
}

const ProjectHighlight = ({ projects }: IProps) => {
	const [activeId, setActiveId] = useState<{ id: string; index: number }>({
		id: projects[0].id,
		index: 1
	})

	const activeItem = useMemo(() => {
		return projects.find(p => p.id === activeId.id)!
	}, [activeId])

	const items = useMemo(() => {
		return projects.map(p => ({
			id: p.id,
			name: p.area.location,
			image: p.area.images[0]
		}))
	}, [])

	return (
		<div
			className={
				'  mt-[50px] lg:mt-[100px] flex flex-col gap-4 lg:gap-[50px] items-center'
			}
		>
			<HaasGroteskText
				className={'font-medium lg:text-[75px] text-[40px] text-center'}
			>
				Our Projects
			</HaasGroteskText>
			<div className='hidden md:flex max-w-max-wrap mx-4 lg:w-wrap lg:grid grid-cols-1 lg:grid-cols-[500px_584px] justify-between items-center lg:mx-auto gap-6 lg:gap-0'>
				<div
					className={
						'grid grid-cols-3 grid-rows-1 gap-2.5  lg:hidden order-[-1]'
					}
				>
					{projects.map((p, index) => (
						<div
							className={cn(
								'grid place-content-center rounded-10  w-full py-3.5',
								activeItem.id === p.id
									? 'gradient-bg'
									: 'bg-white border'
							)}
							key={p.id}
						>
							<span
								onClick={() =>
									setActiveId({ id: p.id, index: index + 1 })
								}
								className={cn(
									'font-inter font-semibold text-[18px]',
									activeItem.id === p.id && 'text-white'
								)}
							>
								Case #{index}
							</span>
						</div>
					))}
				</div>
				<ProjectInfo item={activeItem}>
					<VideoButton
						link={''}
						video={'videos/Buttons/ButtonOurProject.webm'}
						className={'w-full flex justify-center items-center'}
					/>
				</ProjectInfo>

				<div className='relative order-[-1] lg:order-1 flex items-center justify-between gap-5 h-full'>
					<div className='hidden lg:flex flex-col items-center justify-between gap-5'>
						{items.map((item, index) => (
							<ActiveButton
								key={item.id}
								activeId={{ id: activeId.id, index: index + 1 }}
								item={item}
								onClick={() =>
									setActiveId({
										id: item.id,
										index: index + 1
									})
								}
							/>
						))}
					</div>
					<CaseCard
						id={activeId.index}
						item={activeItem.area}
						className='w-full aspect-[340/304] lg:w-[500px] lg:h-full'
					/>
				</div>
			</div>
			{/*<div className={'md:hidden px-4 w-full  justify-between items-center'}>*/}
			{/*<ProjectsCarousel/>*/}
			{/*</div>*/}
		</div>
	)
}

export default ProjectHighlight
