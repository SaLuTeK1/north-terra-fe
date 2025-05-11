'use client'

import React, { useState } from 'react'

import { CaseCard } from '@/components/shared/CaseCard/CaseCard'
import { ProjectInfo } from '@/components/shared/ProjectInfo/ProjectInfo'
import { ActiveIndicator } from '@/components/ui/active-indicator'
import { CtaButton } from '@/components/ui/cta-button'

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
		<div className='wrap grid grid-cols-[500px_584px] justify-between items-center mx-auto'>
			<ProjectInfo item={info}>
				<CtaButton>
					See Our Cases <ArrowIcon />
				</CtaButton>
			</ProjectInfo>

			<div className='relative flex items-center justify-between gap-5 h-full'>
				<div className='flex flex-col items-center justify-between gap-5'>
					{items.map(item => (
						<div
							key={item.id}
							className='flex items-center gap-2 cursor-pointer'
							onClick={() => setActiveId(item.id)}
						>
							<span className='text-xs text-black font-medium'>
								#{item.id}
							</span>
							<ActiveIndicator
								isActive={activeId === item.id}
								className='h-[35px]'
							/>
						</div>
					))}
				</div>
				<CaseCard item={activeItem} className='w-[500px] h-full' />
			</div>
		</div>
	)
}

export default ProjectHighlight
