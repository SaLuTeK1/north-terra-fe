'use client';

import * as AccordionPrimitive from '@radix-ui/react-accordion';
import * as React from 'react';



import { cn } from '@/lib/utils';





function Accordion({
	...props
}: React.ComponentProps<typeof AccordionPrimitive.Root>) {
	return <AccordionPrimitive.Root data-slot='accordion' {...props} />
}

interface Item extends React.ComponentProps<typeof AccordionPrimitive.Item>{
	isBg?: boolean
}

function AccordionItem({ className, isBg = true, ...props }: Item) {
	return (
		<AccordionPrimitive.Item
			data-slot='accordion-item'
			className={cn(
				'border-b md:border-b-[3px] border-black transition-all duration-300 py-2 md:py-7 ',
				isBg && 'data-[state=open]:bg-[rgba(118,158,236,0.25)]',
				className
			)}
			{...props}
		/>
	)
}

function AccordionTrigger({
	className,
	children,
	...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
	return (
		<AccordionPrimitive.Header className='flex'>
			<AccordionPrimitive.Trigger
				data-slot='accordion-trigger'
				className={cn(
					'group cursor-pointer md:px-8 focus-visible:border-ring focus-visible:ring-ring/50 flex flex-1 items-center justify-between gap-4 text-left text-sm outline-none disabled:pointer-events-none disabled:opacity-50',
					className
				)}
				{...props}
			>
				{children}
				<span
					className={
						'transition-transform duration-300 ease-out rotate-0 group-data-[state=open]:-rotate-45 will-change-transform text-black group-data-[state=open]:text-[#4582EE]'
					}
				>
					{/* <ArrowIcon className='fill-[#1E458A] ' /> */}
					<svg
						className={'md:w-[46px] md:h-[23px] w-[30px] h-[20px]  '}
						width='46'
						height='23'
						viewBox='0 0 46 23'
						fill='none'
						xmlns='http://www.w3.org/2000/svg'
					>
						<path
							d='M1.5 9.5459C0.671573 9.5459 0 10.2175 0 11.0459C0 11.8743 0.671573 12.5459 1.5 12.5459V11.0459V9.5459ZM45.5607 12.1066C46.1464 11.5208 46.1464 10.571 45.5607 9.98524L36.0147 0.439297C35.4289 -0.14649 34.4792 -0.14649 33.8934 0.439297C33.3076 1.02508 33.3076 1.97483 33.8934 2.56062L42.3787 11.0459L33.8934 19.5312C33.3076 20.117 33.3076 21.0667 33.8934 21.6525C34.4792 22.2383 35.4289 22.2383 36.0147 21.6525L45.5607 12.1066ZM1.5 11.0459V12.5459L44.5 12.5459V11.0459V9.5459L1.5 9.5459V11.0459Z'
							fill='currentColor'
						/>
					</svg>
				</span>
			</AccordionPrimitive.Trigger>
		</AccordionPrimitive.Header>
	)
}

function AccordionContent({
	className,
	children,
	...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
	return (
		<AccordionPrimitive.Content
			data-slot='accordion-content'
			className='data-[state=closed]:animate-accordion-up  data-[state=open]:animate-accordion-down overflow-hidden text-sm'
			{...props}
		>
			<div className={cn('pt-5 pb-4 pl-1 pr-1 md:pr-0 md:pl-[232px]', className)}>{children}</div>
		</AccordionPrimitive.Content>
	)
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
