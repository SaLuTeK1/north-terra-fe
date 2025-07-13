'use client'

import { FC, useState } from 'react'

import { CustomAccordion } from '@/components/shared/Accordion/CustomAccordion'
import { HaasGroteskText } from '@/components/ui/haas-grotesk-text'

import { faqsSection } from '@/configs/db'

const FaQs: FC = () => {
	const [activeId, setActiveId] = useState<number | null>(1) // активний за замовчуванням

	const handleToggle = (id: number) => {
		setActiveId(prev => (prev === id ? null : id))
	}

	return (
		<div
			className={
				'max-w-max-wrap mx-4 md:w-wrap md:mx-auto my-[50px] md:my-[100px] flex flex-col items-center'
			}
		>
			<HaasGroteskText
				className={
					'lg:text-[75px] text-[40px] font-medium text-center '
				}
			>
				Frequently Asked Questions
			</HaasGroteskText>
			<div className={'w-full grid grid-cols-1 gap-5 mt-[50px]'}>
				{faqsSection.map(i => (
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

export { FaQs }
