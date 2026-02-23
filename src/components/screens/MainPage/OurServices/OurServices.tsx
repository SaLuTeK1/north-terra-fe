'use client'

import React from 'react'

import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger
} from '@/components/ui/accordion'

import { useGsapAccordionIntro } from '@/hooks/animations/useGsapAccordionIntro'

import { ourServices } from '@/configs/db'

const OurServices = () => {
	const containerRef = useGsapAccordionIntro({
		titleSelector: '.our-services-title'
	})

	return (
		<div
			ref={containerRef}
			className={
				'mx-[20px] lg:mx-auto flex flex-col  my-[50px] md:my-[100px] max-w-[1380px] '
			}
		>
			<span className='our-services-title lg:text-[55px] font-grotesk text-[40px] uppercase mb-6 md:mb-[50px] md:pl-[232px]'>
				Our Services
			</span>

			<section className=' w-full'>
				{/* Desktop grid */}
				<Accordion type='multiple' className='w-full'>
					{ourServices.map(service => (
						<AccordionItem
							key={service.id}
							value={String(service.id)}
						>
							<AccordionTrigger className='flex flex-row items-center '>
								<div className='flex flex-row items-center gap-4 md:gap-0 '>
									<span className='text-main-blue font-grotesk md:w-[200px] text-[22px] md:text-[40px]'>
										0{service.id}
									</span>
									<span className='font-grotesk text-[18px] leading-[21px] md:text-[40px] md:leading-[46px]'>
										{service.title}
									</span>
								</div>
							</AccordionTrigger>
							<AccordionContent className=''>
								<span className='flex font-grotesk md:md:w-[65%] text-[14px] text-maingrey md:text-[22px]'>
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
