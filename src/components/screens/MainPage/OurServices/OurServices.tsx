'use client'

import React from 'react'

import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger
} from '@/components/ui/accordion'

import { ourServices } from '@/configs/db'

const OurServices = ({ noTitle }: { noTitle?: boolean }) => {
	return (
		<div
			// ref={containerRef}
			className={
				'mx-4 md:mx-auto flex flex-col  my-[50px] md:my-[100px] max-w-[1380px] '
			}
		>
			{!noTitle && (
				<span
					className={
						'lg:text-[55px] font-grotesk text-[40px] uppercase mb-6 md:mb-[50px] pl-[232px]'
					}
				>
					Our Services
				</span>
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
									<span className='text-main-blue font-grotesk w-[200px] text-[16px] lg:text-[40px]'>
										0{service.id}
									</span>
									<span className='font-grotesk text-[16px] lg:text-[40px]'>
										{service.title}
									</span>
								</div>
							</AccordionTrigger>
							<AccordionContent className=''>
								<span className='flex font-grotesk w-[65%] text-[16px] text-maingrey lg:text-[22px]'>
									{service.description}
								</span>
							</AccordionContent>
						</AccordionItem>
					))}
				</Accordion>
			</section>
		</div>
	)
}

export default OurServices
