'use client';

import React, { FC, useRef } from 'react';



import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { HaasGroteskText } from '@/components/ui/haas-grotesk-text';



import { useGsapAccordionIntro } from '@/hooks/animations/useGsapAccordionIntro';





const FaQs: FC = () => {
	const topLineRef = useRef<HTMLDivElement | null>(null)
	const bottomLineRef = useRef<HTMLDivElement | null>(null)

	const containerRef = useGsapAccordionIntro({
		titleSelector: '.faqs-title',
		animateLines: true,
		topLineRef,
		bottomLineRef
	})


	const faqsSection = [
		{
			id: 1,
			name: 'Why choose North Terra for your project?',
			description: (
				<HaasGroteskText>
					With over{' '}
					<span className='text-blue-600'>
						30 years of experience
					</span>
					, North Terra has completed{' '}
					<span className='text-blue-600'>
						1,000+ earthworks projects
					</span>{' '}
					across Toronto and the GTA. Backed by a fleet of{' '}
					<span className='text-blue-600'>70+ machines</span> and a
					team of{' '}
					<span className='text-blue-600'>50+ professionals</span>, we
					deliver the capacity and control required for complex
					commercial, industrial, and residential developments.
				</HaasGroteskText>
			)
		},
		{
			id: 2,
			name: 'How do you help optimise a project’s budget?',
			description: (
				<HaasGroteskText>
					We get involved early to{' '}
					<span className='text-blue-600'>
						identify the most efficient solutions and minimize
						unnecessary costs
					</span>{' '}
					before work begins on site. Through careful planning and{' '}
					<span className='text-blue-600'>
						executing work efficiently
					</span>
					, we help reduce delays, rework, and unnecessary costs
					throughout the construction process.
				</HaasGroteskText>
			)
		},
		{
			id: 3,
			name: 'What technology do you use on your projects?',
			description: (
				<HaasGroteskText>
					We use <span className='text-blue-600'>AGTEK</span> for
					accurate takeoffs and production planning before
					construction begins. On site,{' '}
					<span className='text-blue-600'>Topcon machine</span>{' '}
					control technology, combined with{' '}
					<span className='text-blue-600'>
						modern heavy equipment
					</span>{' '}
					, enables controlled execution and reliable accuracy across
					demanding site conditions.
				</HaasGroteskText>
			)
		},
		{
			id: 4,
			name: 'What scale of projects do you take?',
			description: (
				<HaasGroteskText>
					We support projects of{' '}
					<span className='text-blue-600'>varying scale</span>, from{' '}
					<span className='text-blue-600'>smaller site</span>{' '}
					developments to large, complex{' '}
					<span className='text-blue-600'>
						industrial and commercial projects
					</span>{' '}
					. Our focus is not only on project size, but on delivering
					each scope with{' '}
					<span className='text-blue-600'>
						consistent performance, technical control
					</span>
					, and attention to site-specific conditions.
				</HaasGroteskText>
			)
		},
		{
			id: 5,
			name: 'How do you maintain accuracy and consistency on site?',
			description: (
				<HaasGroteskText>
					Accuracy and consistency are maintained through{' '}
					<span className='text-blue-600'>experienced operators</span>
					, on-site supervision, and clearly defined workflows. Our
					teams work from coordinated plans and verified elevations,
					ensuring{' '}
					<span className='text-blue-600'>
						each phase is executed accurately and aligns with the
						overall scope of work.
					</span>
				</HaasGroteskText>
			)
		}
	]

	return (
		<div
			id='faqs'
			ref={containerRef}
			className={
				'mx-4 md:mx-auto relative my-[50px] md:my-[100px] flex flex-col max-w-[1380px]'
			}
		>
			<div
				ref={topLineRef}
				className={
					'hidden lg:block absolute left-[415px] -top-[75px] w-[3px] h-[70px] bg-secondary-blue/25'
				}
			/>
			<div
				ref={bottomLineRef}
				className={
					'hidden lg:block absolute left-[415px] top-[170px] w-[3px] h-[60px] bg-secondary-blue/25'
				}
			/>
			<span
				className={
					'faqs-title lg:text-[55px] font-grotesk text-[40px] md:pl-[232px] uppercase'
				}
			>
				Frequently Asked <br/>Questions
			</span>
			<Accordion type='multiple' className='mt-6 md:mt-[50px] w-full'>
				{faqsSection.map(i => (
					<AccordionItem key={i.id} value={String(i.id)}>
						<AccordionTrigger className='flex flex-row items-center'>
							<div className='flex flex-row items-center gap-4 md:gap-0'>
								<span
									className='text-main-blue font-grotesk md:w-[200px] text-[22px] md:text-[40px]'
								>
									0{i.id}
								</span>
								<span
									className='font-grotesk text-[18px] leading-[21px] md:text-[40px] md:leading-[46px]'
								>
									{i.name}
								</span>
							</div>
						</AccordionTrigger>
						<AccordionContent className=''>
							<span
								className='flex font-grotesk md:w-[85%] text-[14px] text-maingrey lg:text-[22px]'
							>
								{i.description}
							</span>
						</AccordionContent>
					</AccordionItem>
				))}
			</Accordion>
		</div>
	)
}

export { FaQs }
