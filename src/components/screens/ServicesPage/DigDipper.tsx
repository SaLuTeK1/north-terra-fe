'use client'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import React, { useEffect, useRef } from 'react'

import {
        Accordion,
        AccordionContent,
        AccordionItem,
        AccordionTrigger
} from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { HaasGroteskText } from '@/components/ui/haas-grotesk-text'

import { useIsMobile } from '@/hooks/useIsMobile'

import PenIcon from '@/assets/icons/PenIcon'
import { ArrowIcon } from '@/assets/icons/ArrowIcon'

import { digDipper } from '@/configs/db'

gsap.registerPlugin(ScrollTrigger)

const DigDipper = () => {
        const [openItems, setOpenItems] = React.useState<string[]>(
                () => (digDipper[0] ? [String(digDipper[0].id)] : [])
        )
        const isMobile = useIsMobile()
        const stickyRef = useRef<HTMLDivElement>(null)

	useEffect(() => {
		if (isMobile) return

		const ctx = gsap.context(() => {
			if (!stickyRef.current) return
			if (isMobile) return

			ScrollTrigger.create({
				trigger: stickyRef.current,
				start: 'top top+=20',
				endTrigger: '.dig-accordion-end',
				end: 'bottom 30%',
				pin: true,
				pinSpacing: false
			})
		})

		return () => ctx.revert()
	}, [isMobile])

        useEffect(() => {
                const timeout = setTimeout(() => ScrollTrigger.refresh(), 300)
                return () => clearTimeout(timeout)
        }, [openItems])

        const handleAccordionChange = (values: string[]) => {
                setOpenItems(values)
        }

	return (
		<div className={'mx-4 max-w-max-wrap md:w-wrap md:mx-auto'}>
			<div className='flex flex-col md:grid md:grid-cols-2 md:gap-[10%] justify-between mb-[50px] lg:mb-[100px]'>
				<div className={'flex h-full'}>
					<div
						ref={stickyRef}
						className='flex flex-col h-max gap-5 w-full  z-10'
					>
						<HaasGroteskText className='text-[40px] lg:text-[55px] font-medium'>
							Let&#39;s Dig Deeper
						</HaasGroteskText>
						<p className='text-[14px] md:text-[16px] lg:text-[20px] mb-4 lg:mb-0 font-inter font-medium text-maingrey'>
							Every project is unique — but our process is always
							precise. Explore each stage of our work in detail.
						</p>
						<Button
							className={'hidden md:flex w-full md:mt-[50px]'}
						>
							Become a client
							<PenIcon size={24} color={'#ffffff'} />
						</Button>
					</div>
				</div>

                                <Accordion
                                        type='multiple'
                                        value={openItems}
                                        onValueChange={handleAccordionChange}
                                        className='flex flex-col h-max gap-5 dig-accordion-end'
                                >
                                        {digDipper.map(i => (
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

                                <Button className={'flex md:hidden w-full mt-6'}>
					Become a client
					<PenIcon size={24} color={'#ffffff'} />
				</Button>
			</div>
		</div>
	)
}

export { DigDipper }
