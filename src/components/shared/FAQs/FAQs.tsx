'use client'

import { FC } from 'react'

import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger
} from '@/components/ui/accordion'
import { HaasGroteskText } from '@/components/ui/haas-grotesk-text'

import { faqsSection } from '@/configs/db'

const FaQs: FC = () => {
	return (
		<div
			className={
				'mx-4 md:mx-8 my-[50px] md:my-[100px] flex flex-col items-center'
			}
		>
			<HaasGroteskText
				className={'lg:text-[75px] text-[40px] font-medium text-center'}
			>
				Frequently Asked Questions
			</HaasGroteskText>
			<Accordion type='multiple' className='mt-[50px] w-full'>
				{faqsSection.map(i => (
					<AccordionItem key={i.id} value={String(i.id)}>
						<AccordionTrigger className='flex flex-row items-center '>
							<div className='flex flex-row items-center '>
								<HaasGroteskText
									style={{ fontWeight: 400 }}
									className='gradient-text font-inter  w-[200px] text-[16px] lg:text-[40px]'
								>
									0{i.id}
								</HaasGroteskText>
								<HaasGroteskText
									style={{ fontWeight: 400 }}
									className='font-medium text-[16px] lg:text-[40px]'
								>
									{i.name}
								</HaasGroteskText>
							</div>
						</AccordionTrigger>
						<AccordionContent className='pl-[200px]'>
							<HaasGroteskText
								style={{ fontWeight: 400 }}
								className='flex w-[85%] text-[16px] text-maingrey lg:text-[22px]'
							>
								{i.description}
							</HaasGroteskText>
						</AccordionContent>
					</AccordionItem>
				))}
			</Accordion>
		</div>
	)
}

export { FaQs }
