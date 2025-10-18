'use client'

import React from 'react'

import { CaseCard } from '@/components/shared/CaseCard/CaseCard'
import EmblaCarousel from '@/components/shared/EmblaCarousel/ThumbCarousel/EmblaCarousel'
import { ProjectInfo } from '@/components/shared/ProjectInfo/ProjectInfo'
import { Button } from '@/components/ui/button'

import { ArrowIcon } from '@/assets/icons/ArrowIcon'

import { cn } from '@/lib/utils'
import { IProject } from '@/shared/interfaces/project.interface'

const ProjectsCarousel = ({ projects }: { projects: IProject[] }) => {
	return (
		<div className={''}>
			<EmblaCarousel
				renderThumb={(item, active, index, onClick) => (
					<div
						className={cn(
							'grid place-content-center transition rounded-10 w-full py-3.5',
							active ? 'gradient-bg' : 'bg-white border'
						)}
						key={item.id}
						onClick={onClick}
					>
						<span
							className={cn(
								'font-inter font-semibold text-[18px]',
								active && 'text-white'
							)}
						>
							Case #{index + 1}
						</span>
					</div>
				)}
				renderSlide={(item, index) => (
					<>
						<CaseCard
							id={index + 1}
							item={item.area}
							className='w-full mb-6 aspect-[340/304] lg:w-[500px] lg:h-full'
						/>
						<ProjectInfo item={item}>
							<Button className={'w-full'}>
								Experience Our Projects
								<ArrowIcon
									className={`fill-white`}
									width={20}
									height={20}
								/>
							</Button>
						</ProjectInfo>
					</>
				)}
				slides={projects}
			/>
		</div>
	)
}

export default ProjectsCarousel
