'use client'

import React from 'react'

import { CaseCard } from '@/components/shared/CaseCard/CaseCard'
import EmblaCarousel from '@/components/shared/EmblaCarousel/ThumbCarousel/EmblaCarousel'
import { ProjectInfo } from '@/components/shared/ProjectInfo/ProjectInfo'
import { VideoButton } from '@/components/ui/video-button'

import { projects } from '@/configs/db'
import { cn } from '@/lib/utils'

const ProjectsCarousel = () => {
	return (
		<div className={''}>
			<EmblaCarousel
				renderThumb={(item, active, onClick) => (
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
							Case #{item.id}
						</span>
					</div>
				)}
				renderSlide={item => (
					<>
						<CaseCard
							id={item.id}
							item={item.area}
							className='w-full mb-6 aspect-[340/304] lg:w-[500px] lg:h-full'
						/>
						<ProjectInfo item={item}>
							<VideoButton
								link=''
								video='videos/Buttons/ButtonOurProject.webm'
								className='w-full flex justify-center items-center'
							/>
						</ProjectInfo>
					</>
				)}
				slides={projects}
			/>
		</div>
	)
}

export default ProjectsCarousel
