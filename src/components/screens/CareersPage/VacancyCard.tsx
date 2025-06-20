'use client'

import gsap from 'gsap'
import { FC, useLayoutEffect, useRef } from 'react'

import { VacancyForm } from '@/components/screens/CareersPage/VacancyForm'
import { Card } from '@/components/ui/card'
import { CtaButton } from '@/components/ui/cta-button'
import { HaasGroteskText } from '@/components/ui/haas-grotesk-text'

import { useToggleCard } from '@/hooks/useToggleCard'

import { ArrowIcon } from '@/assets/icons/ArrowIcon'

import { IVacancy } from '@/shared/interfaces/vacancies.interface'

interface IProps {
	className: string
	vacancy: IVacancy
	isActive: boolean
	onToggle: () => void
}

const VacancyCard: FC<IProps> = ({ vacancy, isActive, onToggle }) => {
	const {
		title,
		smallDescription,
		extortion,
		id,
		benefits,
		fullDescription
	} = vacancy

	const { contentRef, arrowRef } = useToggleCard(isActive)

	return (
		<Card
			onClick={onToggle}
			className={'rounded-10 py-5 px-[22px] cursor-pointer'}
		>
			<div className={'flex flex-col gap-5 mb-5'}>
				<div className={'flex flex-row items-center justify-between'}>
					<HaasGroteskText className={'font-medium text-[35px]'}>
						{title}
					</HaasGroteskText>
					<ArrowIcon color={'#1E458A'} ref={arrowRef} />
				</div>
				<span className={'font-inter text-[22px] font-medium'}>
					{smallDescription}
				</span>
				<div className={'flex gap-5'}>
					{extortion.map((ex, index) => (
						<CtaButton
							className={'px-4 py-[13px] '}
							key={`${ex}-${index}-${id}`}
						>
							{ex}
						</CtaButton>
					))}
				</div>
			</div>
			<div
				ref={contentRef}
				style={{ overflow: 'hidden', height: 0, opacity: 0 }}
			>
				{benefits?.length > 0 && (
					<div className='flex flex-col gap-2 border-y border-main-grey py-5 mb-5'>
						<h3 className='text-[22px] font-semibold font-inter text-main-blue uppercase'>
							Benefits
						</h3>
						<ul className='list-disc list-inside text-[18px]'>
							{benefits.map((benefit, index) => (
								<li key={index}>{benefit}</li>
							))}
						</ul>
					</div>
				)}
				{/* Full Description */}
				<div className='flex flex-col gap-2'>
					<h3 className='text-[22px] font-semibold font-inter text-main-blue uppercase'>
						Full-Description
					</h3>
					<p className='whitespace-pre-line text-[17px] leading-relaxed'>
						{fullDescription}
					</p>
				</div>
				<VacancyForm />
			</div>
		</Card>
	)
}

export { VacancyCard }
