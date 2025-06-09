'use client'

import React, { useState } from 'react'

import { CustomAccordion } from '@/components/shared/Accordion/CustomAccordion'
import { HaasGroteskText } from '@/components/ui/haas-grotesk-text'

import { digDipper } from '@/configs/db'

const DigDipper = () => {
	const [activeId, setActiveId] = useState<number | null>(1) // активний за замовчуванням

	const handleToggle = (id: number) => {
		setActiveId(prev => (prev === id ? null : id))
	}

	return (
		<div
			className='grid justify-between'
			style={{ gridTemplateColumns: '500px 580px' }}
		>
			<div>
				<HaasGroteskText className='text-[55px] font-medium'>
					Let&#39;s Dig dipper
				</HaasGroteskText>
				<p className='font-inter font-medium text-maingrey'>
					Every project is unique — but our process is always precise.
					Explore each stage of our work in detail.
				</p>
			</div>
			<div className='flex flex-col gap-5'>
				{digDipper.map(i => (
					<CustomAccordion
						key={i.id}
						item={i}
						isActive={i.id === activeId}
						onToggle={() => handleToggle(i.id)}
					/>
				))}
			</div>
		</div>
	)
}

export { DigDipper }
