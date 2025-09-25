'use client'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import React, { useEffect, useRef } from 'react'

import { CustomAccordion } from '@/components/shared/Accordion/CustomAccordion'
import { Button } from '@/components/ui/button'
import { HaasGroteskText } from '@/components/ui/haas-grotesk-text'

import { useIsMobile } from '@/hooks/useIsMobile'
import { useSingleToggle } from '@/hooks/useToggleCard'

import PenIcon from '@/assets/icons/PenIcon'

import { digDipper } from '@/configs/db'

gsap.registerPlugin(ScrollTrigger)

const DigDipper = () => {
	const { toggle, isActive } = useSingleToggle<number>(1)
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
	}, [toggle])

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

				<div className='flex flex-col h-max gap-5 dig-accordion-end'>
					{digDipper.map(i => (
						<CustomAccordion
							key={i.id}
							item={i}
							isActive={isActive(i.id)}
							onToggle={() => toggle(i.id)}
						/>
					))}
				</div>

				<Button className={'flex md:hidden w-full mt-6'}>
					Become a client
					<PenIcon size={24} color={'#ffffff'} />
				</Button>
			</div>
		</div>
	)
}

export { DigDipper }
