'use client'

import React, { useState } from 'react'

import { ActiveButton } from '@/components/shared/ActiveButton/ActiveButton'
import { CaseCard } from '@/components/shared/CaseCard/CaseCard'
import { ProjectInfo } from '@/components/shared/ProjectInfo/ProjectInfo'
import { CtaButton } from '@/components/ui/cta-button'
import { HaasGroteskText } from '@/components/ui/haas-grotesk-text'

import { ArrowIcon } from '@/assets/icons/ArrowIcon'
import Location from '@/assets/images/project1.png'

const ProjectHighlight = () => {
	const info = {
		title: 'Prologis Halton Hills Industrial Park',
		description:
			'Comprehensive excavation and siteworks delivered across 100+ acres at Prologis Halton Hills. ' +
			'The scope included cut-and-fill balancing, deep foundation excavation near utilities, and stormwater pond construction. ' +
			'Executed safely, on schedule, and to spec despite technical and environmental challenges.'
	}

	const items = [
		{
			id: 1,
			location: '3199 LakeShore Blvd W',
			image: Location,
			url: ''
		},
		{
			id: 2,
			location: '3199 LakeShore Blvd W',
			image: Location,
			url: ''
		},
		{
			id: 3,
			location: '3199 LakeShore Blvd W',
			image: Location,
			url: ''
		}
	]

	const [activeId, setActiveId] = useState(1)
	const activeItem = items.find(i => i.id === activeId)!

	return (
		<div className={'mt-[100px] flex flex-col gap-[50px] items-center'}>
			<HaasGroteskText className={'font-medium text-[75px] text-center'}>
				Our Projects
			</HaasGroteskText>
			<div className='wrap grid grid-cols-[500px_584px] justify-between items-center mx-auto'>
				<ProjectInfo item={info}>
					<CtaButton>
						See Our Cases <ArrowIcon />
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
					<CaseCard item={activeItem} className='w-[500px] h-full' />
				</div>
			</div>
		</div>
	)
}

export default ProjectHighlight
