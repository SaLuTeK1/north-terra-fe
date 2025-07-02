'use client'

import { FC } from 'react'

import { Card } from '@/components/ui/card'

import { useToggleCard } from '@/hooks/useToggleCard'

import { ArrowIcon } from '@/assets/icons/ArrowIcon'

import { IAccordion } from '@/shared/interfaces/info.card.interface'

interface IProps {
	isActive: boolean
	item: IAccordion
	onToggle: () => void
}

const CustomAccordion: FC<IProps> = ({ isActive, item, onToggle }) => {
	const { name, id, description } = item

	const { contentRef, arrowRef } = useToggleCard(isActive)

	return (
		<Card
			className='p-3.5 lg:p-5 rounded-10 cursor-pointer'
			onClick={onToggle}
		>
			<div className='flex flex-row items-center justify-between'>
				<div className='flex flex-row items-center gap-4'>
					<span className='gradient-text font-inter font-medium text-[16px] lg:text-[20px]'>
						#{id}
					</span>
					<span className='font-inter font-medium text-[16px] lg:text-[22px] pr-2 lg:pr-0'>
						{name}
					</span>
				</div>

				<ArrowIcon className={'fill-[#1E458A]'} ref={arrowRef} />
			</div>

			<div
				ref={contentRef}
				style={{ overflow: 'hidden', height: 0, opacity: 0 }}
			>
				<p className='font-inter font-medium text-[16px] lg:text-[22px] text-maingrey '>
					{description}
				</p>
			</div>
		</Card>
	)
}

export { CustomAccordion }
