'use client'

import React from 'react'

import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger
} from '@/components/ui/accordion'
import { HaasGroteskText } from '@/components/ui/haas-grotesk-text'

import { ourServices } from '@/configs/db'

const OurServices = ({ noTitle }: { noTitle?: boolean }) => {
	return (
		<div
			// ref={containerRef}
			className={'mx-4 md:mx-8 flex flex-col  my-[50px] md:my-[100px] '}
		>
			{!noTitle && (
				<HaasGroteskText
					className={
						'lg:text-[55px] text-[40px] uppercase mb-6 md:mb-[50px] pl-[200px]'
					}
				>
					Our Services
				</HaasGroteskText>
			)}
			<section className=' w-full'>
				{/* Desktop grid */}
				<Accordion type='multiple' className='w-full'>
					{ourServices.map(service => (
						<AccordionItem
							key={service.id}
							value={String(service.id)}
						>
							<AccordionTrigger className='flex flex-row items-center '>
								<div className='flex flex-row items-center '>
									<HaasGroteskText
										style={{ fontWeight: 400 }}
										className='gradient-text font-inter  w-[200px] text-[16px] lg:text-[40px]'
									>
										0{service.id}
									</HaasGroteskText>
									<HaasGroteskText
										style={{ fontWeight: 400 }}
										className='font-medium text-[16px] lg:text-[40px]'
									>
										{service.title}
									</HaasGroteskText>
								</div>
							</AccordionTrigger>
							<AccordionContent className='pl-[200px]'>
								<HaasGroteskText
									style={{ fontWeight: 400 }}
									className='flex w-[65%] text-[16px] text-maingrey lg:text-[22px]'
								>
									{service.description}
								</HaasGroteskText>
							</AccordionContent>
						</AccordionItem>
					))}
				</Accordion>
			</section>
		</div>
	)
}

export default OurServices
