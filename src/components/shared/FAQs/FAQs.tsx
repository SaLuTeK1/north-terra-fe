'use client'

import { FC } from 'react'

import {
        Accordion,
        AccordionContent,
        AccordionItem,
        AccordionTrigger
} from '@/components/ui/accordion'
import { Card } from '@/components/ui/card'

import { ArrowIcon } from '@/assets/icons/ArrowIcon'
import { HaasGroteskText } from '@/components/ui/haas-grotesk-text'

import { faqsSection } from '@/configs/db'

const FaQs: FC = () => {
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
                        <Accordion type='multiple' className='w-full grid grid-cols-1 gap-5 mt-[50px]'>
                                {faqsSection.map(i => (
                                        <AccordionItem key={i.id} value={String(i.id)} className='border-none'>
                                                <Card className='rounded-10 p-0'>
                                                        <AccordionTrigger
                                                                className='group px-3.5 py-3.5 text-left hover:no-underline focus-visible:ring-0 focus-visible:ring-offset-0 lg:px-5 lg:py-5'
                                                        >
                                                                <div className='flex w-full flex-row items-center justify-between'>
                                                                        <div className='flex flex-row items-center gap-4'>
                                                                                <span className='gradient-text font-inter font-medium text-[16px] lg:text-[20px]'>
                                                                                        #{i.id}
                                                                                </span>
                                                                                <span className='font-inter font-medium text-[16px] lg:text-[22px] pr-2 lg:pr-0'>
                                                                                        {i.name}
                                                                                </span>
                                                                        </div>

                                                                        <ArrowIcon className='fill-[#1E458A] transition-transform duration-300 group-data-[state=open]:-rotate-45' />
                                                                </div>
                                                        </AccordionTrigger>
                                                        <AccordionContent className='px-3.5 pt-3 pb-3.5 lg:px-5 lg:pb-5'>
                                                                <p className='font-inter font-medium text-[16px] text-maingrey lg:text-[22px]'>
                                                                        {i.description}
                                                                </p>
                                                        </AccordionContent>
                                                </Card>
                                        </AccordionItem>
                                ))}
                        </Accordion>
                </div>
        )
}

export { FaQs }
