'use client'

import React, { useMemo, useState } from 'react'

import { ActiveButton } from '@/components/shared/ActiveButton/ActiveButton'
import { CaseCard } from '@/components/shared/CaseCard/CaseCard'
import { ProjectInfo } from '@/components/shared/ProjectInfo/ProjectInfo'
import { CtaButton } from '@/components/ui/cta-button'
import { HaasGroteskText } from '@/components/ui/haas-grotesk-text'
import { VideoButton } from '@/components/ui/video-button'

import { ArrowIcon } from '@/assets/icons/ArrowIcon'

import { projects } from '@/configs/db'

const ProjectHighlight = () => {
	const [activeId, setActiveId] = useState(1)

	const activeItem = useMemo(() => {
		return projects.find(p => p.id === activeId)!
	}, [activeId])

	const items = useMemo(() => {
		return projects.map(p => ({
			id: p.id,
			name: p.area.location,
			image: p.area.image
		}))
	}, [])

	return (
		<div
			className={
				'mt-[50px] md:mt-[100px] flex flex-col gap-4 md:gap-[50px] items-center'
			}
		>
			<HaasGroteskText
				className={'font-medium md:text-[75px] text-[40px] text-center'}
			>
				Our Projects
			</HaasGroteskText>
			<div className='mx-4 md:wrap grid grid-cols-1 md:grid-cols-[500px_584px] justify-between items-center md:mx-auto gap-6 md:gap-0'>
				<ProjectInfo item={activeItem}>
					<VideoButton
						link={''}
						video={'videos/Buttons/ButtonOurProject.webm'}
						className={'w-full flex justify-center items-center'}
					/>
				</ProjectInfo>

				<div className='relative order-[-1] flex items-center justify-between gap-5 h-full'>
					<div className='hidden md:flex flex-col items-center justify-between gap-5'>
						{items.map(item => (
							<ActiveButton
								key={item.id}
								activeId={activeId}
								item={item}
								onClick={() => setActiveId(item.id)}
							/>
						))}
					</div>
					<CaseCard
						id={activeId}
						item={activeItem.area}
						className='w-full aspect-[340/304] md:w-[500px] md:h-full'
					/>
				</div>
			</div>
		</div>
	)
}

export default ProjectHighlight
