'use client'

import { FC, useState } from 'react'

import { CustomAccordion } from '@/components/shared/Accordion/CustomAccordion'
import { HaasGroteskText } from '@/components/ui/haas-grotesk-text'

import { faqsSection } from '@/configs/db'
import { useMultiToggle } from '@/hooks/useMultiToggle'

const FaQs: FC = () => {

	const { isActive, toggle } = useMultiToggle<number>();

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
						isActive={isActive(i.id)}
						onToggle={() => toggle(i.id)}
					/>
				))}
			</div>
		</div>
	)
}

export { FaQs }
