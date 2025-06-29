'use client'

import React from 'react'

import { CustomAccordion } from '@/components/shared/Accordion/CustomAccordion'
import { CtaButton } from '@/components/ui/cta-button'
import { HaasGroteskText } from '@/components/ui/haas-grotesk-text'

import { useSingleToggle } from '@/hooks/useToggleCard'

import PenIcon from '@/assets/icons/PenIcon'

import { digDipper } from '@/configs/db'

const DigDipper = () => {
	const { toggle, isActive } = useSingleToggle<number>(1)

	return (
		<div
			className='grid justify-between mb-[100px]'
			style={{ gridTemplateColumns: '500px 580px' }}
		>
			<div className={'flex flex-col gap-5'}>
				<HaasGroteskText className='text-[55px] font-medium'>
					Let&#39;s Dig dipper
				</HaasGroteskText>
				<p className='font-inter font-medium text-maingrey'>
					Every project is unique — but our process is always precise.
					Explore each stage of our work in detail.
				</p>
				<CtaButton
					className={'w-full flex items-center justify-center'}
				>
					Become a client
					<PenIcon color={'#fff'} size={18} />
				</CtaButton>
			</div>
			<div className='flex flex-col gap-5'>
				{digDipper.map(i => (
					<CustomAccordion
						key={i.id}
						item={i}
						isActive={isActive(i.id)}
						onToggle={() => toggle(i.id)}
					/>
				))}
			</div>
		</div>
	)
}

export { DigDipper }
