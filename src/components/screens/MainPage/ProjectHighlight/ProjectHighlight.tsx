'use client'

import React, { useMemo, useState } from 'react'

import { ActiveButton } from '@/components/shared/ActiveButton/ActiveButton'
import { CaseCard } from '@/components/shared/CaseCard/CaseCard'
import { ProjectInfo } from '@/components/shared/ProjectInfo/ProjectInfo'
import { CtaButton } from '@/components/ui/cta-button'
import { HaasGroteskText } from '@/components/ui/haas-grotesk-text'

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
		<div className={'mt-[100px] flex flex-col gap-[50px] items-center'}>
			<HaasGroteskText className={'font-medium text-[75px] text-center'}>
				Our Projects
			</HaasGroteskText>
			<div className='wrap grid grid-cols-[500px_584px] justify-between items-center mx-auto'>
				<ProjectInfo item={activeItem}>
					<CtaButton
						className={'w-full flex justify-center items-center'}
					>
						Experience Our Projects <ArrowIcon />
					</CtaButton>
				</ProjectInfo>

				<div className='relative flex items-center justify-between gap-5 h-full'>
					<div className='flex flex-col items-center justify-between gap-5'>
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
						className='w-[500px] h-full'
					/>
				</div>
			</div>
		</div>
	)
}

export default ProjectHighlight
